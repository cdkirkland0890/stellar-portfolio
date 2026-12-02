import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Starfield } from "@/components/Starfield";

export const metadata: Metadata = {
  title: "About Corey Kirkland",
  description:
    "Learn about Corey Kirkland and the thoughtful, distinctive websites he creates.",
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Starfield />
      <Navbar />

      <header className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="static-navbar mt-4 flex items-center justify-between rounded-full border border-border/60 bg-card/50 px-6 py-3 backdrop-blur-xl">
          <Link href="/#home" className="font-medium tracking-wide">
            COREY<span className="text-primary">.</span>KIRKLAND
          </Link>
          <nav
            aria-label="Page navigation"
            className="flex items-center gap-3 text-xs text-muted-foreground sm:gap-6 sm:text-sm"
          >
            <Link href="/#home" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-foreground">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main
        id="about"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center px-6 py-20"
      >
        <div className="w-full rounded-[2.5rem] border border-border/60 bg-card/50 p-8 backdrop-blur-xl sm:p-14">
          <p className="text-xs uppercase tracking-[0.25em] text-primary">
            Beyond the orbit
          </p>
          <div className="mt-5 grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-start">
            <div>
              <h1 className="text-5xl font-light tracking-tight sm:text-7xl">
                About <span className="text-gradient">me.</span>
              </h1>
              <p className="max-w-2xl text-xl font-light leading-relaxed text-muted-foreground sm:text-2xl">
                Thoughtful, distinctive websites shaped around the people and
                ideas behind them.
              </p>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
                I&apos;m a website designer and software engineer passionate about creating modern, intuitive, and engaging digital experiences. I enjoy combining creative design with technical problem-solving to build websites and applications that are not only visually appealing but also functional, responsive, and user-focused.

                With a background in leadership, coaching, and organizational development, I bring a unique perspective to software development—one built on discipline, adaptability, attention to detail, and a commitment to continuous improvement. I approach every project with the mindset of solving problems, exploring new technologies, and turning ideas into practical solutions.

                My goal is to create digital experiences that make an impact, challenge conventional design, and bring functionality and creativity together. I&apos;m constantly learning, building, and refining my craft as I grow as a designer and software engineer.
              </p>
              <Link
                href="/#home"
                className="mt-9 inline-flex rounded-full border border-border/60 px-6 py-3 text-sm transition-colors hover:border-primary hover:text-primary"
              >
                Return to the galaxy
              </Link>
            </div>
            <ul className="grid gap-3 text-sm">
              <li className="rounded-2xl border border-border/60 bg-background/40 p-5">
                <span className="text-gradient text-3xl font-light">08</span>
                <span className="ml-4 text-muted-foreground">
                  Projects completed
                </span>
              </li>
              <li className="rounded-2xl border border-border/60 bg-background/40 p-5">
                <span className="text-gradient text-3xl font-light">03</span>
                <span className="ml-4 text-muted-foreground">Clients</span>
              </li>
              <li className="rounded-2xl border border-border/60 bg-background/40 p-5">
                <span className="text-gradient text-3xl font-light">2025</span>
                <span className="ml-4 text-muted-foreground">
                  Designing for the web since
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
