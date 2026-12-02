"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { GalaxyPortal } from "@/components/GalaxyPortal";
import { Starfield } from "@/components/Starfield";
import { SolarSystem } from "@/components/SolarSystem";

const DEMOS = "https://digital-portfolio-9jq5-iubzkhceq-cdk-irkland.vercel.app/demos";
const projects = [
  { title: "Jordan & Jordan", tag: "Property Services", href: `${DEMOS}/jordan/index.html`, image: "/jordan-and-jordan-logo.svg", hue: 30, size: 120, ring: true },
  { title: "Wyze Guyz Tattoo", tag: "Tattoo Studio", href: `${DEMOS}/wyze/index.html`, image: `${DEMOS}/wyze/assets/logo.jpg`, hue: 0, size: 96 },
  { title: "A Million Books", tag: "Book Community", href: `${DEMOS}/books/index.html`, image: `${DEMOS}/books/images/Library2.jpg`, hue: 170, size: 140 },
  { title: "The Beans Place", tag: "Café", href: `${DEMOS}/beans-place/index.html`, image: `${DEMOS}/beans-place/thumbnail.webp`, hue: 60, size: 88, ring: true },
  { title: "Into the Breach", tag: "Fitness", href: `${DEMOS}/fitness/index.html`, image: `${DEMOS}/fitness/fitness-card.jpg`, hue: 220, size: 110 },
  { title: "The Art of Self-Care", tag: "Barbershop", href: `${DEMOS}/barbershop/index.html`, image: `${DEMOS}/barbershop/Assets/Images/hero.jpg`, hue: 285, size: 130 },
  { title: "Austin Oni Paintball", tag: "Sports & Recreation", href: `${DEMOS}/oni/index.html`, image: `${DEMOS}/oni/assets/carousell1.jpg`, hue: 140, size: 100, ring: true },
  { title: "3-7FA Giving Tree", tag: "Community", href: `${DEMOS}/giving-tree/index.html`, image: `${DEMOS}/giving-tree/Assets/3-7fa-insignia.png`, hue: 250, size: 90 },
];

export default function Home() {
  const [mouse, setMouse] = useState({ x: 50, y: 30 });
  const [scroll, setScroll] = useState(0);
  const [isPortalVisible, setIsPortalVisible] = useState(true);

  useEffect(() => {
    const home = document.getElementById("home");
    const work = document.getElementById("work");
    const onMove = (e: globalThis.MouseEvent) =>
      setMouse({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
    const updatePortalVisibility = () => {
      const homeBounds = home?.getBoundingClientRect();
      const workBounds = work?.getBoundingClientRect();
      const portalSize = Math.min(240, Math.max(72, window.innerWidth * 0.18));
      const portalBottom = window.innerHeight / 2 + portalSize / 2 + 40;
      setIsPortalVisible(
        Boolean(
          homeBounds &&
            workBounds &&
            homeBounds.bottom > 0 &&
            homeBounds.top < window.innerHeight &&
            workBounds.top > portalBottom,
        ),
      );
    };
    const onScroll = () => {
      setScroll(window.scrollY);
      updatePortalVisibility();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updatePortalVisibility);
    updatePortalVisibility();

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("is-visible")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updatePortalVisibility);
      io.disconnect();
    };
  }, []);

  const docH = typeof document === "undefined" ? 1 : Math.max(1, document.body.scrollHeight - window.innerHeight);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Starfield />
      <Navbar />
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-primary" style={{ transform: `scaleX(${scroll / docH})` }} />
      {isPortalVisible && <GalaxyPortal />}
      <div
        className="pointer-events-none fixed inset-0 -z-0 transition-[background] duration-500"
        style={{ background: `radial-gradient(600px circle at ${mouse.x}% ${mouse.y}%, var(--glow), transparent 60%)` }}
      />
      <div className="orb pointer-events-none fixed -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" style={{ transform: `translate(${mouse.x * 0.3}px, ${scroll * 0.2}px)` }} />
      <div className="orb pointer-events-none fixed -right-40 top-1/2 h-[32rem] w-[32rem] rounded-full bg-accent/20 blur-3xl" style={{ transform: `translate(${-mouse.x * 0.3}px, ${-scroll * 0.15}px)` }} />

      <header id="home" className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mt-4 flex items-center justify-between rounded-full border border-border/60 bg-card/50 px-6 py-3 backdrop-blur-xl">
          <span className="font-medium tracking-wide">COREY<span className="text-primary">.</span>KIRKLAND</span>
          <nav
            aria-label="Portfolio sections"
            className="flex items-center gap-3 text-xs text-muted-foreground sm:gap-6 sm:text-sm"
          >
            <a href="#home" className="whitespace-nowrap transition-colors hover:text-foreground">Home</a>
            <a href="/about" className="whitespace-nowrap transition-colors hover:text-foreground">About</a>
            <a href="#contact" className="whitespace-nowrap transition-colors hover:text-foreground">Contact</a>
          </nav>
        </div>
        <div className="py-28 sm:py-40" style={{ transform: `translateY(${scroll * 0.25}px)`, opacity: Math.max(0, 1 - scroll / 600) }}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Design · Development · Experience
          </p>
          <h1 className="max-w-[68vw] text-5xl font-light leading-[1.05] tracking-tight sm:text-7xl sm:max-w-[72%]">
            Designing calm, <span className="text-gradient font-normal">future‑ready</span> digital experiences.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">
            Thoughtful, distinctive websites shaped around the people and ideas behind them.
          </p>
          <a href="#work" className="mt-10 inline-flex rounded-full bg-gradient-primary px-8 py-4 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-105">
            Explore selected work
          </a>
        </div>
      </header>

      <main id="work" className="relative z-10 pb-32">
        <div className="reveal mx-auto mb-4 flex max-w-6xl items-end justify-between px-6">
          <h2 className="text-3xl font-light sm:text-4xl">Selected projects</h2>
        </div>
        <SolarSystem projects={projects} />
      </main>

      <footer id="contact" className="relative z-10 mx-auto max-w-6xl px-6 pb-10">
        <div className="reveal rounded-[2.5rem] border border-border/60 bg-card/50 p-10 backdrop-blur-xl sm:p-14">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Contact</h3>
              <ul className="mt-5 space-y-3 text-sm">
                <li><a className="transition-colors hover:text-primary" href="mailto:cd.kirkland@yahoo.com">cd.kirkland@yahoo.com</a></li>
                <li>Have an idea? Let&apos;s make it real.</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Get in touch</h3>
              <a href="mailto:cd.kirkland@yahoo.com" className="mt-5 inline-flex rounded-full bg-gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition-transform hover:scale-105">Start a conversation</a>
            </div>
          </div>
          <p className="mt-14 text-xs text-muted-foreground">© 2026 Corey Kirkland. Built with intention.</p>
        </div>
      </footer>
    </div>
  );
}
