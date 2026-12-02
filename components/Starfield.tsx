"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; r: number; tw: number };

export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0;
    let stars: Star[] = [];
    type Shooter = { x: number; y: number; vx: number; vy: number; life: number; max: number };
    let shooters: Shooter[] = [];
    let nextShot = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const color = getComputedStyle(document.documentElement).getPropertyValue("--star").trim() || "white";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 2500);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1, r: Math.random() * 1.3 + 0.2, tw: Math.random() * Math.PI * 2,
      }));
    };
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / w - 0.5) * 2;
      mouse.ty = (e.clientY / h - 0.5) * 2;
    };

    const draw = (t: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const sy = window.scrollY;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const s of stars) {
        const px = (((s.x - mouse.x * 40 * s.z) % w) + w) % w;
        const py = (((s.y - mouse.y * 40 * s.z - sy * 0.3 * s.z) % h) + h) % h;
        ctx.globalAlpha = (0.35 + 0.65 * s.z) * (0.6 + 0.4 * Math.sin(t * 0.002 + s.tw));
        ctx.beginPath();
        ctx.arc(px, py, s.r * s.z * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (t > nextShot) {
        nextShot = t + 1500 + Math.random() * 3500;
        const angle = Math.PI * (0.15 + Math.random() * 0.2);
        const speed = 9 + Math.random() * 7;
        const dir = Math.random() < 0.5 ? 1 : -1;
        shooters.push({ x: Math.random() * w, y: Math.random() * h * 0.5, vx: Math.cos(angle) * speed * dir, vy: Math.sin(angle) * speed, life: 0, max: 50 + Math.random() * 40 });
      }
      ctx.lineCap = "round";
      shooters = shooters.filter((sh) => {
        sh.x += sh.vx; sh.y += sh.vy; sh.life++;
        const fade = Math.sin((sh.life / sh.max) * Math.PI);
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 10, sh.y - sh.vy * 10);
        grad.addColorStop(0, color);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = fade;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 10, sh.y - sh.vy * 10);
        ctx.stroke();
        return sh.life < sh.max;
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
