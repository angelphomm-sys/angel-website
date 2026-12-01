import Image from "next/image";
import Link from "next/link";
import { TrackView, TrackLink } from "./Track";

// Other Side Foods situation analysis (class project, September 2026), short like the Hope Scholars page:
// one line on the project, the key slides, what I found, what I recommended, and the full deck as a PDF.
// Every finding below is from the deck (public/downloads/Other-Side-Foods-Situation-Analysis-Angel-Phommachan.pdf).

const pdf = "/downloads/Other-Side-Foods-Situation-Analysis-Angel-Phommachan.pdf";
const img = (n: string) => `/images/case/other-side-foods/${n}.jpg`;

const slides = [
  { src: img("04-product-market"), alt: "Slide: Four one-ingredient snacks in a growing category, with prices and industry numbers", label: "The product and the market" },
  { src: img("10-buyers"), alt: "Slide: Three buyers, and what stops each one: the label-reading parent, the mission-minded local, and the food maker", label: "Three buyers" },
  { src: img("13-competitors"), alt: "Slide: Competitors win on price and reach, not mission, a table of six competitors", label: "Competitors" },
  { src: img("08-search"), alt: "Slide: Search is the biggest untapped channel, with domain rating, keywords, and AI mentions", label: "Search" },
  { src: img("18-site-journey"), alt: "Slide: A simple store built to sell 6-packs, with the site map and where the site sits in the customer journey", label: "The website" },
  { src: img("21-action-plan"), alt: "Slide: Action plan, fix the basics then get found, in now, next, and later columns", label: "The action plan" },
];

const found = [
  "100% of profits go to The Other Side Village, which no competitor matches, but the mission sits below the fold.",
  "One brand uses six names and three web addresses, which splits search results.",
  "Search is the biggest gap: 4 keywords and 4 visits a month, while “freeze dried mango” gets 1,400 searches.",
];

const recommended = [
  "Now: pick one name, fix the trust gaps, and add a wholesale quote form.",
  "Next: lead with the 100% mission, write for search, and post short videos.",
  "Later: add a sampler and referral reward, pitch Utah grocers, and test $50 free shipping.",
];

export function OtherSideFoodsCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-12">
      <TrackView event="case_view_other-side-foods" />

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 items-center">
        <div className="flex flex-col gap-4">
          <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">Other Side Foods · Situation analysis</p>
          <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">The Product and the Mission Are Ready</h1>
          <p className="text-[19px] md:text-[21px] leading-relaxed">A 23-slide situation analysis of Other Side Foods, a Salt Lake City freeze-dried fruit brand that gives 100% of its profits to The Other Side Village.</p>
          <p className="text-[15px] leading-relaxed text-mid border-l-2 border-accent pl-4">Class project for Intro to Digital Marketing at UVU, September 2026. Not commissioned by Other Side Foods.</p>
          <TrackLink event="cta_osf_deck" href={pdf} target="_blank" rel="noopener noreferrer" className="self-start bg-accent text-cream rounded-full px-6 py-3.5 text-[15px] font-semibold hover:bg-accent-deep transition-colors whitespace-nowrap">See the full deck (PDF) ↗</TrackLink>
        </div>
        <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: "16 / 9" }}>
          <Image src={img("01-cover")} alt="Deck cover: Situation Analysis, Other Side Foods, with three fruit snack bags" fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {slides.map((s) => (
          <figure key={s.src} className="m-0 flex flex-col gap-3">
            <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: "16 / 9" }}>
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 640px, 100vw" className="object-contain" />
            </div>
            <figcaption className="text-[14px] font-semibold">{s.label}</figcaption>
          </figure>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <section className="flex flex-col gap-4">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">What I found</h2>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {found.map((t) => <li key={t} className="flex gap-3 text-[17px] leading-relaxed"><span className="text-accent-deep font-extrabold" aria-hidden="true">→</span><span>{t}</span></li>)}
          </ul>
        </section>
        <section className="flex flex-col gap-4">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">What I recommended</h2>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {recommended.map((t) => <li key={t} className="flex gap-3 text-[17px] leading-relaxed"><span className="text-accent-deep font-extrabold" aria-hidden="true">→</span><span>{t}</span></li>)}
          </ul>
        </section>
      </div>

      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
