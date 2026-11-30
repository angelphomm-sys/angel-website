import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";

// Hope Scholars alumni testimonial cards, short like the brochure page: what I made, how it helps, and the cards.
// Shown with Tahj's and Jose's cards only (Angel, 2026-11-30).

const made = [
  "A testimonial card for each alum: photo, name, major, class year, current role, a pull quote, and their story in first person.",
  "The same four prompts for every story: a hard moment, how Hope Scholars helped, where they are now, and a message to donors.",
  "Built in Adobe Express to UVU brand guidelines, with each card kept separate so the web team can place one student at a time.",
];

const helps = [
  { k: "Shows real outcomes", v: "Students see where alumni go, from associate product manager to marketing coordinator at Grand America Hotels & Resorts." },
  { k: "Speaks to two audiences", v: "The same card works for a student deciding whether to apply and a donor deciding whether to give." },
  { k: "Grows with the program", v: "New alumni drop into the same layout, so the set stays consistent as more stories come in." },
];

const cards = [
  { src: "/images/case/hope-scholars-cards/tahj.jpg", alt: "Testimonial card for Tahj Daly, Business and Analysis, Class of 2025, with a family photo and his story", label: "Tahj Daly, Class of 2025" },
  { src: "/images/case/hope-scholars-cards/jose.jpg", alt: "Testimonial card for Jose Sorcia, Business and Analysis, Class of 2026, with his portrait and story", label: "Jose Sorcia, Class of 2026" },
];

export function HopeScholarsCardsCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-10">
      <TrackView event="case_view_hope-scholars-cards" />

      <header className="flex flex-col gap-4 max-w-[820px]">
        <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">Hope Scholars at UVU · Testimonial cards</p>
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">Alumni Testimonial Cards</h1>
        <p className="text-[19px] md:text-[21px] leading-relaxed">The program needed alumni stories it could use on its website and in a printed book. I collected the stories and designed a card for each alum.</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-2">
        {cards.map((c) => (
          <figure key={c.src} className="m-0 flex flex-col gap-3">
            <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: "1600 / 1083" }}>
              <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-contain" />
            </div>
            <figcaption className="text-[14px] font-semibold">{c.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <section className="flex flex-col gap-4">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">What I made</h2>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {made.map((t) => (
              <li key={t} className="flex gap-3 text-[17px] leading-relaxed"><span className="text-accent-deep font-extrabold" aria-hidden="true">→</span><span>{t}</span></li>
            ))}
          </ul>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">How it helps the program</h2>
          <dl className="flex flex-col gap-4 m-0">
            {helps.map((h) => (
              <div key={h.k} className="flex flex-col gap-1">
                <dt className="text-[17px] font-semibold">{h.k}</dt>
                <dd className="m-0 text-[17px] leading-relaxed">{h.v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
