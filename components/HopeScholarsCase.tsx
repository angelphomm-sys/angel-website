import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";

// All of Angel's Hope Scholars work on one page (Angel, 2026-11-30): the donor brochure, the alumni testimonial
// cards, and the LinkedIn banner workshop. Short on purpose: what each piece is, what it does for the program,
// and the work itself. No step pills, tool chips, or "what I would do differently." Numbers come from the pieces.

type Shot = { src: string; alt: string; ratio: string };
type Piece = { id: string; label: string; title: string; made: string; helps: string; shots: Shot[]; cols: 1 | 2 };

const brochureRatio = "2000 / 1294";
const cardRatio = "1600 / 1083";
const slideRatio = "1456 / 819";

const pieces: Piece[] = [
  {
    id: "brochure",
    label: "Raise money",
    title: "Donor brochure",
    made: "A four-page brochure the Legacy Council hands to foundations, local businesses, and donors, in three formats: a bi-fold for council meetings, a tri-fold for events, and an 8-page booklet for foundation proposals. I wrote the copy and designed every page to UVU brand standards.",
    helps: "It puts the gap (1 in 3 first-gen students finish a bachelor's degree) next to the program's proof, 98% retention and growth from 24 to 51 scholars, and ties every gift to one clear unit: $3,000 for one scholar for a year.",
    cols: 1,
    shots: [
      { src: "/images/case/hope-scholars-brochure/outside.jpg", alt: "The brochure's outside spread: the back page with giving tiers and a QR code beside the cover photo of Hope Scholars on a snowy hike", ratio: brochureRatio },
      { src: "/images/case/hope-scholars-brochure/inside.jpg", alt: "The brochure's inside spread: the program and student stories on the left, retention and growth charts on the right", ratio: brochureRatio },
    ],
  },
  {
    id: "cards",
    label: "Tell their stories",
    title: "Alumni testimonial cards",
    made: "A card for each alum with a photo, their major and current role, a pull quote, and their story in their own words. I collected every story with the same four prompts and built the cards in Adobe Express, so the web team can place one student at a time.",
    helps: "Students see where alumni go after UVU, and donors see what their gift made possible. The same card works for the program website and its printed book.",
    cols: 2,
    shots: [
      { src: "/images/case/hope-scholars-cards/tahj.jpg", alt: "Testimonial card for Tahj Daly, Business and Analysis, Class of 2025, with a family photo and his story", ratio: cardRatio },
      { src: "/images/case/hope-scholars-cards/jose.jpg", alt: "Testimonial card for Jose Sorcia, Business and Analysis, Class of 2026, with his portrait and story", ratio: cardRatio },
    ],
  },
  {
    id: "workshop",
    label: "Support scholars",
    title: "LinkedIn banner workshop",
    made: "A 9-slide deck for a 10-minute workshop at a monthly Hope Scholars meeting, presented by a fellow student. It covers why a banner matters, where things go, what to try and avoid, and examples by major.",
    helps: "First-gen students, many setting up LinkedIn for the first time, leave with three steps they can finish that night.",
    cols: 2,
    shots: [
      { src: "/images/case/linkedin-banner-workshop/02-why.jpg", alt: "Slide: Your Story Starts At The Top, comparing a default LinkedIn banner with a designed one", ratio: slideRatio },
      { src: "/images/case/linkedin-banner-workshop/04-try-avoid.jpg", alt: "Slide: Try this and avoid this, with a clean banner beside a busy one", ratio: slideRatio },
      { src: "/images/case/linkedin-banner-workshop/05-examples.jpg", alt: "Slide: Good examples, not rules, with sample banners for accounting and business and analysis", ratio: slideRatio },
      { src: "/images/case/linkedin-banner-workshop/09-make-yours.jpg", alt: "Slide: Make Yours, three steps to create a LinkedIn banner", ratio: slideRatio },
    ],
  },
];

export function HopeScholarsCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-14">
      <TrackView event="case_view_hope-scholars" />

      <header className="flex flex-col gap-4 max-w-[820px]">
        <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">Hope Scholars at UVU · Scholarship program</p>
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">Marketing for Hope Scholars</h1>
        <p className="text-[19px] md:text-[21px] leading-relaxed">Hope Scholars is a donor-funded scholarship program for first-generation business students at UVU&rsquo;s Woodbury School of Business. As its marketing and operations intern, I make the pieces that help it raise money, tell its students&rsquo; stories, and support its scholars.</p>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
          {pieces.map((p) => (
            <a key={p.id} href={`#${p.id}`} className="hit text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">{p.title}</a>
          ))}
        </nav>
      </header>

      {pieces.map((p, i) => (
        <section key={p.id} id={p.id} className="flex flex-col gap-6 scroll-mt-24 border-t border-line pt-10">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-accent-deep">{String(i + 1).padStart(2, "0")} · {p.label}</p>
              <h2 className="text-h2 font-display font-semibold tracking-[-0.015em] leading-none">{p.title}</h2>
            </div>
            <div className="flex flex-col gap-3 text-[17px] leading-relaxed">
              <p>{p.made}</p>
              <p><strong>How it helps:</strong> {p.helps}</p>
            </div>
          </div>
          <div className={`grid gap-6 ${p.cols === 2 ? "md:grid-cols-2" : ""}`}>
            {p.shots.map((s) => (
              <div key={s.src} className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: s.ratio }}>
                <Image src={s.src} alt={s.alt} fill sizes={p.cols === 2 ? "(min-width: 768px) 640px, 100vw" : "(min-width: 1440px) 1280px, 100vw"} className="object-contain" />
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="border-t border-line pt-10 max-w-[820px] flex flex-col gap-3">
        <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">Together</h2>
        <p className="text-[18px] leading-relaxed">Each piece does a different job with one voice. Donors see the need and the proof, future students see where alumni go, and current scholars get help building their careers.</p>
      </section>

      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
