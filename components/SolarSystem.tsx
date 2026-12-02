import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Planet } from "@/components/Planet";

type Project = Parameters<typeof Planet>[0]["p"];

export function SolarSystem({ projects }: { projects: Project[] }) {
  const outer = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const paused = useRef(false);
  const focusRef = useRef<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const go = (dir: number) => {
    const n = projects.length;
    const next = focus === null ? (dir > 0 ? 0 : n - 1) : (focus + dir + n) % n;
    focusRef.current = next;
    setFocus(next);
  };
  const close = () => { focusRef.current = null; setFocus(null); };

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    const box = outer.current;
    if (!cv || !ctx || !box) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = projects.length;
    const angles = projects.map((_, i) => i * 2.39996);
    let w = 0, h = 0, raf = 0, last = performance.now(), rot = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      const cx = w * 0.08;
      const cy = h * 0.42;
      const f = 1000;
      const tilt = 0.32;
      const rMin = Math.max(180, w * 0.18);
      const rMax = w * 0.72;
      const radius = (i: number) => rMin + ((rMax - rMin) * i) / Math.max(1, n - 1);
      const project = (a: number, r: number) => {
        const X = Math.cos(a) * r;
        const Z = Math.sin(a) * r;
        const s = f / Math.max(160, f - Z * 0.55);
        return { x: cx + X * s, y: cy + Z * tilt * s, s, Z };
      };

      // Orbits
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (let i = 0; i < n; i++) {
        const r = radius(i);
        const steps = 160;
        let prev = project(0, r);
        for (let k = 1; k <= steps; k++) {
          const a = (k / steps) * Math.PI * 2;
          const cur = project(a, r);
          const warm = Math.max(0, 1 - i / (n * 0.7));
          ctx.strokeStyle = `oklch(${0.7 + warm * 0.05} ${0.12 + warm * 0.05} ${70 * warm + 200 * (1 - warm)} / ${0.12 + 0.25 * Math.min(1, cur.s - 0.6)})`;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
          prev = cur;
        }
      }

      // Rotate the whole system so the focused planet swings to the front
      const f0 = focusRef.current;
      if (f0 !== null) {
        const target = Math.PI / 2 - (angles[f0] ?? 0);
        let d = (target - rot) % (Math.PI * 2);
        if (d > Math.PI) d -= Math.PI * 2;
        if (d < -Math.PI) d += Math.PI * 2;
        rot += d * Math.min(1, dt * 0.004);
      }

      // Planets
      items.current.forEach((el, i) => {
        if (!el) return;
        if (!paused.current && !reduce && focusRef.current === null) angles[i] = (angles[i] ?? 0) + dt * 0.00009 * (1.5 - i * 0.1);
        const p = project((angles[i] ?? 0) + rot, radius(i));
        el.style.transform = `translate(${p.x}px, ${p.y}px) scale(${Math.min(3.2, p.s * 0.75)})`;
        el.style.zIndex = String(Math.round(1000 + p.Z));
        el.style.opacity = String(Math.min(1, Math.max(0.35, p.s)));
      });
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [projects]);

  const stats = [
    { value: "08", label: "Projects completed" },
    { value: "03", label: "Clients" },
    { value: "1+", label: "Years of experience", note: "Since 2025" },
  ];
  const fp = focus !== null ? projects[focus] : undefined;

  return (
    <div ref={outer} className="relative h-screen">
      <div className="flex h-full">
        <div className="relative h-full w-full overflow-hidden md:w-[62%]">
          <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
          <div className="sun pointer-events-none absolute rounded-full" style={{ width: "31vh", height: "31vh", left: "8%", top: "40%", transform: "translate(-50%,-50%)", zIndex: 1000 }} />
          <div
            className="absolute inset-0"
            onMouseOver={(e) => { paused.current = !!(e.target as HTMLElement).closest("a"); }}
            onMouseLeave={() => { paused.current = false; }}
          >
            {projects.map((p, i) => (
              <div
                key={p.title}
                ref={(el) => { items.current[i] = el; }}
                className="absolute left-0 top-0 origin-top-left will-change-transform hover:!z-[5000]"
              >
                <div className="-translate-x-1/2" style={{ marginTop: -(p.size * 0.45) / 2 }}>
                  <Planet p={{ ...p, size: Math.round(p.size * 0.45) }} i={i} />
                </div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-14 left-1/2 z-[6000] flex -translate-x-1/2 items-center gap-3 rounded-full border border-border/60 bg-card/60 p-1.5 backdrop-blur-xl">
            <button type="button" aria-label="Previous project" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full text-lg text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">←</button>
            <span className="min-w-28 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {focus === null ? "Browse projects" : `${focus + 1} / ${projects.length}`}
            </span>
            <button type="button" aria-label="Next project" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full text-lg text-foreground transition-colors hover:bg-primary hover:text-primary-foreground">→</button>
          </div>
          <p className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Hover a planet · use the arrows to preview
          </p>
        </div>

        <aside className="relative z-10 hidden h-full w-[38%] flex-col justify-center gap-4 py-10 pl-4 pr-8 md:flex">
          <div className="rounded-[1.75rem] border border-border/60 bg-card/70 p-4 shadow-glow backdrop-blur-xl">
            {fp && focus !== null ? (
              <>
                <div className="relative h-40 w-full overflow-hidden rounded-[1.25rem] bg-muted">
                  <Image
                    src={fp.image}
                    alt={`${fp.title} preview`}
                    fill
                    sizes="(min-width: 768px) 38vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">{String(focus + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {fp.tag}</p>
                <h3 className="mt-1 text-lg font-medium text-foreground">{fp.title}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <a href={fp.href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gradient-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-105">Open project ↗</a>
                  <button type="button" onClick={close} className="rounded-full px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground">Close</button>
                </div>
              </>
            ) : (
              <div className="grid h-40 place-items-center rounded-[1.25rem] border border-dashed border-border/60 px-6 text-center text-sm text-muted-foreground">
                Use the arrows to preview a project here.
              </div>
            )}
          </div>
          {stats.map((st) => (
            <div key={st.label} className="flex items-center justify-between rounded-[1.75rem] border border-border/60 bg-card/50 px-6 py-5 backdrop-blur-xl transition-colors hover:border-primary/50">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{st.label}</p>
                {st.note && <p className="mt-1 text-xs text-muted-foreground/70">{st.note}</p>}
              </div>
              <span className="text-gradient text-4xl font-light">{st.value}</span>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
