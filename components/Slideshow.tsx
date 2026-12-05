"use client";
import { useRef, useState } from "react";
import Image from "next/image";

// An on-page slideshow for a deck: one slide at a time. Big arrows sit on the slide itself so it's obvious it
// slides, with a counter on the slide and dots underneath. Keyboard arrows work when focused, and swipe works on touch.
export function Slideshow({ slides, title }: { slides: { src: string; alt: string }[]; title: string }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const start = useRef<number | null>(null);
  const go = (d: number) => setI((v) => Math.min(n - 1, Math.max(0, v + d)));
  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 grid place-items-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-ink text-cream text-[26px] md:text-[30px] leading-none shadow-[0_4px_16px_rgba(0,0,0,0.25)] ring-2 ring-cream hover:bg-accent transition-colors disabled:opacity-0 disabled:pointer-events-none";

  return (
    <div
      className="w-full flex flex-col gap-3 outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}
    >
      <div
        className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist touch-pan-y"
        style={{ aspectRatio: "16 / 9" }}
        onPointerDown={(e) => { if (e.pointerType !== "mouse") start.current = e.clientX; }}
        onPointerUp={(e) => { if (start.current === null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 30) go(dx < 0 ? 1 : -1); }}
        onPointerCancel={() => { start.current = null; }}
      >
        {slides.map((s, k) => (
          // Only the current slide and its neighbors mount, so a 22-slide deck doesn't load all at once.
          Math.abs(k - i) <= 1 && (
            <div key={s.src} className="absolute inset-0 transition-opacity duration-200" style={{ opacity: k === i ? 1 : 0 }} aria-hidden={k !== i}>
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1100px) 1040px, 100vw" quality={90} className="object-contain" priority={k === 0} draggable={false} />
            </div>
          )
        ))}
        <button type="button" className={`${arrow} left-3 md:left-4`} onClick={() => go(-1)} disabled={i === 0} aria-label="Previous slide">‹</button>
        <button type="button" className={`${arrow} right-3 md:right-4`} onClick={() => go(1)} disabled={i === n - 1} aria-label="Next slide">›</button>
        <span className="absolute top-3 right-3 z-10 rounded-full bg-ink/80 text-cream px-3 py-1 font-mono text-[12px] font-medium tabular-nums" aria-live="polite">{i + 1} / {n}</span>
      </div>
      <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Go to slide">
        {slides.map((s, k) => (
          <button key={s.src} type="button" onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} aria-current={k === i ? "true" : undefined}
            className="grid place-items-center w-6 h-6">
            <span className={`block rounded-full transition-all ${k === i ? "w-5 h-2 bg-ink" : "w-2 h-2 bg-ink/25 hover:bg-ink/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
