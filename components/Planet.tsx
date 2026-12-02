import Image from "next/image";

type Project = { title: string; tag: string; href: string; image: string; hue: number; size: number; ring?: boolean };

export function Planet({ p, i }: { p: Project; i: number }) {
  const sphere = `radial-gradient(circle at 32% 28%, oklch(0.92 0.08 ${p.hue}) 0%, oklch(0.68 0.16 ${p.hue}) 30%, oklch(0.32 0.12 ${p.hue + 30}) 70%, oklch(0.14 0.04 ${p.hue + 40}) 100%)`;
  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${p.title} — ${p.tag}`}
      className="group relative flex flex-col items-center outline-hidden"
    >
      <div className="planet-float relative" style={{ animationDelay: `${i * -1.3}s` }}>
        {/* Thumbnail preview on hover */}
        <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-4 w-56 -translate-x-1/2 translate-y-3 scale-90 rounded-[1.5rem] border border-border/60 bg-card/80 p-3 opacity-0 shadow-glow backdrop-blur-xl transition-all duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100">
          <div className="relative h-36 w-full overflow-hidden rounded-[1rem] bg-muted">
            <Image
              src={p.image}
              alt={`${p.title} preview`}
              fill
              sizes="224px"
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex items-center justify-between px-1 text-xs">
            <span className="truncate text-muted-foreground">{p.title}</span>
            <span className="text-primary">Open ↗</span>
          </div>
        </div>

        <div
          className="relative rounded-full transition-transform duration-500 ease-out group-hover:scale-110"
          style={{ width: p.size, height: p.size, background: sphere, boxShadow: `0 0 60px -10px oklch(0.7 0.16 ${p.hue} / 0.6), inset -12px -16px 40px oklch(0 0 0 / 0.5)` }}
        >
          <Image
            src={p.image}
            alt=""
            aria-hidden
            width={p.size}
            height={p.size}
            unoptimized
            className="absolute inset-0 h-full w-full scale-90 rounded-full object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
          <div className="planet-spin absolute inset-0 rounded-full opacity-40" style={{ background: `repeating-linear-gradient(170deg, transparent 0 14%, oklch(1 0 0 / 0.12) 14% 18%)` }} />
        </div>
        {p.ring && (
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border-2 transition-transform duration-500 group-hover:scale-110"
            style={{ width: p.size * 1.7, height: p.size * 0.45, transform: "translate(-50%,-50%) rotate(-18deg)", borderColor: `oklch(0.8 0.1 ${p.hue} / 0.5)` }}
          />
        )}
      </div>
      <h3 className="mt-3 whitespace-nowrap text-sm font-medium text-foreground transition-colors group-hover:text-primary">{p.title}</h3>
      <p className="whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{p.tag}</p>
    </a>
  );
}
