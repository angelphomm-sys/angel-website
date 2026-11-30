import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";

// LinkedIn banner workshop deck for a Hope Scholars monthly meeting, short like the brochure page.
// Slide 8 (the presenter's own banner, with his photo and email) is left off on purpose.

const made = [
  "A 9-slide Canva deck for a 10-minute talk, written so a student could present it.",
  "A clear arc: why a banner matters, where things go, what to try and avoid, examples by major, and three steps to finish.",
  "Every rule shown next to a banner that proves it, in Woodbury School of Business greens.",
];

const helps = [
  { k: "Builds career readiness", v: "Gives first-gen students a profile that introduces them before they have a network." },
  { k: "Puts a student at the front of the room", v: "A peer presents, so the advice comes from someone in the same seat." },
  { k: "Ends with action", v: "Students leave with three steps they can finish that night." },
];

const slides = [
  { src: "/images/case/linkedin-banner-workshop/02-why.jpg", alt: "Slide: Your Story Starts At The Top, comparing a default LinkedIn banner with a designed one", label: "Why it matters" },
  { src: "/images/case/linkedin-banner-workshop/03-where.jpg", alt: "Slide: Your banner has two key spots, photo on the left and text on the right", label: "Where things go" },
  { src: "/images/case/linkedin-banner-workshop/04-try-avoid.jpg", alt: "Slide: Try this and avoid this, with a clean banner beside a busy one", label: "Try this, avoid this" },
  { src: "/images/case/linkedin-banner-workshop/05-examples.jpg", alt: "Slide: Good examples, not rules, with sample banners for accounting and business and analysis", label: "Examples by major" },
  { src: "/images/case/linkedin-banner-workshop/09-make-yours.jpg", alt: "Slide: Make Yours, three steps to create a LinkedIn banner", label: "Make yours" },
];

export function LinkedInWorkshopCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-10">
      <TrackView event="case_view_linkedin-banner-workshop" />

      <header className="flex flex-col gap-4 max-w-[820px]">
        <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">Hope Scholars at UVU · Workshop deck</p>
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">Design Your LinkedIn Banner</h1>
        <p className="text-[19px] md:text-[21px] leading-relaxed">Hope Scholars holds a workshop at its monthly meetings. I built this 10-minute deck for a student, Javi Molina, to present.</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {slides.map((s) => (
          <figure key={s.src} className="m-0 flex flex-col gap-3">
            <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: "1456 / 819" }}>
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 640px, 100vw" className="object-contain" />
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
