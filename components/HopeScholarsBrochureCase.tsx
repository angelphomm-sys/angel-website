import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";

// Hope Scholars donor brochure, kept short on purpose (Angel, 2026-11-30): show what I made, say in a few lines
// what it does for the program, and let the brochure carry the page. No step pills, tool chips, or
// "what I would do differently." Every number below is printed in the brochure itself.

const made = [
  "A four-page donor brochure for the Legacy Council to hand to foundations, local businesses, and donors.",
  "The same design in three formats: a bi-fold for council meetings, a tri-fold for events, and an 8-page booklet for foundation proposals.",
  "All of the messaging, copy, layout, and print files, built to UVU and Woodbury School of Business brand standards.",
];

const helps = [
  { k: "Makes the case", v: "Shows the gap (1 in 3 first-gen students finish a bachelor's degree) next to the program's proof: 98% retention and growth from 24 to 51 scholars." },
  { k: "Makes giving easy", v: "Ties every gift to one clear unit, $3,000 for one scholar for a year, with three giving tiers, a QR code, and check instructions." },
  { k: "Works in every room", v: "Gives the program one consistent message for board meetings, event tables, and foundation proposals." },
];

const spreads = [
  { src: "/images/case/hope-scholars-brochure/outside.jpg", alt: "The brochure's outside spread: the back page with giving tiers and a QR code beside the cover photo of Hope Scholars on a snowy hike", label: "Outside: the cover and the ask" },
  { src: "/images/case/hope-scholars-brochure/inside.jpg", alt: "The brochure's inside spread: the program and student stories on the left, retention and growth charts on the right", label: "Inside: the need and the proof" },
];

export function HopeScholarsBrochureCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-10">
      <TrackView event="case_view_hope-scholars-brochure" />

      <header className="flex flex-col gap-4 max-w-[820px]">
        <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">Hope Scholars at UVU · Donor brochure</p>
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">First in Their Family. Not the Last.</h1>
        <p className="text-[19px] md:text-[21px] leading-relaxed">The program&rsquo;s assistant dean asked for one piece the Legacy Council could use to raise money for first-generation business scholars. I wrote and designed it.</p>
      </header>

      <div className="flex flex-col gap-8">
        {spreads.map((s) => (
          <figure key={s.src} className="m-0 flex flex-col gap-3">
            <div className="relative w-full overflow-hidden rounded-2xl bg-mist" style={{ aspectRatio: "2000 / 1294" }}>
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1440px) 1280px, 100vw" className="object-contain" />
            </div>
            <figcaption className="text-[14px] font-semibold">{s.label}</figcaption>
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
