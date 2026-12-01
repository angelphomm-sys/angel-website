"use client";
import { useRef, useState } from "react";
import Image from "next/image";

// An on-page slideshow for a deck: one slide at a time, arrows, a counter, keyboard arrows when focused,
// and swipe on touch. Slides are images, so there is no file to download.
export function Slideshow({ slides, title }: { slides: { src: string; alt: string }[]; title: string }) {
  const [i, setI] = useState(0);
  const n = slides.length;
  const start = useRef<number | null>(null);
  const go = (d: number) => setI((v) => Math.min(n - 1, Math.max(0, v + d)));
  const btn = "grid place-items-center w-11 h-11 rounded-full bg-ink text-cream text-[20px] leading-none disabled:opacity-30 hover:bg-accent transition-colors";

  return (
    <div
      className="w-full max-w-[880px] flex flex-col gap-3 outline-none"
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
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 960px) 880px, 100vw" quality={90} className="object-contain" priority={k === 0} draggable={false} />
            </div>
          )
        ))}
      </div>
      <div className="flex items-center justify-between gap-4">
        <button type="button" className={btn} onClick={() => go(-1)} disabled={i === 0} aria-label="Previous slide">‹</button>
        <span className="font-mono text-[13px] font-medium tabular-nums" aria-live="polite">{i + 1} / {n}</span>
        <button type="button" className={btn} onClick={() => go(1)} disabled={i === n - 1} aria-label="Next slide">›</button>
      </div>
    </div>
  );
}
