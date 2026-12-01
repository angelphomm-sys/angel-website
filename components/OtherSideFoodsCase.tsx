import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";
import { Slideshow } from "./Slideshow";

// The Other Side Foods semester client project (fall 2026): the whole digital marketing plan on one page.
// Three parts, each one sentence and an on-page slideshow of the deck (no PDF download, Angel 2026-11-30).
// Slides come from her decks: Section 1 v8, Section 2 FINAL, Section 3 Email and Social, and the welcome flow.
// Skipped: the Sources slide, the instructor "feedback applied" slide, and the thank-you slide.

const img = (n: string) => `/images/case/other-side-foods/${n}.jpg`;
const deck = (prefix: string, alts: string[]) => alts.map((alt, k) => ({ src: img(`${prefix}-${String(k + 1).padStart(2, "0")}`), alt }));

const research = deck("research", [
  "Cover: Situation Analysis, Other Side Foods",
  "Section 1: Company description",
  "A fruit snack company built to fund a village",
  "Four one-ingredient snacks in a growing category",
  "Built for parents and mission-minded shoppers, with four conversion goals",
  "Homepage and Instagram: a strong look, a small reach",
  "Product and Impact pages: easy to buy, mixed brand",
  "Search is the biggest untapped channel",
  "Section 2: Current marketing strategy",
  "Three buyers, and what stops each one",
  "Positioned as clean fruit that helps rebuild lives",
  "One brand, six names, two bag designs",
  "Competitors win on price and reach, not mission",
  "What works for competitors, and Other Side's version",
  "Premium price, one store, light promotion",
  "Strong at keeping customers, no reward for sharing",
  "Section 3: Digital marketing and website",
  "A simple store built to sell 6-packs, and where the site sits in the customer journey",
  "Strong proof and an easy checkout",
  "Competitors give shoppers more reasons to visit",
  "Action plan: fix the basics, then get found",
  "Closing: the product and the mission are ready, now people need to find them",
]);

const search = deck("search", [
  "Cover: SEO and PPC strategy, Every bag rebuilds lives",
  "Persona 1: Community-minded Carly",
  "Persona 2: Purpose-driven Priya",
  "Where the brand stands today in search",
  "Keywords: product and category",
  "Keywords: persona and brand",
  "Google search ad",
  "Google display ad",
  "Landing page",
  "After the purchase: the follow-up plan",
]);

const emailSocial = deck("email-social", [
  "Cover: Email marketing and social media",
  "Welcome series flow: five emails in eight days, split on whether someone ordered",
  "Email 1: Welcome! Your 10% off is inside",
  "Email 2: Every bag rebuilds lives. Here's how.",
  "Social media strategy: lead with the fruit, close with the mission",
  "One-week calendar: six posts, Monday to Thursday",
  "Instagram post 1: a carousel, Real fruit. Unreal flavor.",
  "Instagram posts 2 and 3: a reel and a collab",
  "Facebook posts 1 to 3: link posts",
  "Emails 1 to 3: goals, subject lines, and calls to action",
  "Emails 4 and 5: the no-order and ordered paths",
]);

const parts = [
  { id: "research", label: "Research", title: "Situation analysis", line: "Where the brand stands: its buyers, competitors, website, and search, ending in an action plan.", slides: research },
  { id: "search", label: "Search and ads", title: "SEO and PPC strategy", line: "Two personas, 16 target keywords, a Google search ad, a display ad, and a landing page.", slides: search, link: { href: "https://angelphommachan.my.canva.site/", label: "See the landing page ↗" } },
  { id: "email-social", label: "Email and social", title: "Email and social media", line: "A five-email welcome series and a week of Instagram and Facebook posts.", slides: emailSocial },
];

export function OtherSideFoodsCase() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 md:px-20 py-8 md:py-10 flex flex-col gap-14">
      <TrackView event="case_view_other-side-foods" />

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 items-center">
        <div className="flex flex-col gap-4">
          <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">The Other Side Foods · Semester client project</p>
          <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">A Digital Marketing Plan for The Other Side Foods</h1>
          <p className="text-[19px] md:text-[21px] leading-relaxed">Over a semester, I built a digital marketing plan for a Salt Lake City fruit snack brand that gives 100% of its profits to The Other Side Village.</p>
        </div>
        <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-mist" style={{ aspectRatio: "16 / 9" }}>
          <Image src={img("research-01")} alt="Deck cover: Situation Analysis, Other Side Foods, with three fruit snack bags" fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
        </div>
      </header>

      {parts.map((p, i) => (
        <section key={p.id} id={p.id} className="flex flex-col gap-6 scroll-mt-24 border-t border-line pt-10">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:items-end">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-accent-deep">{String(i + 1).padStart(2, "0")} · {p.label}</p>
              <h2 className="text-h2 font-display font-semibold tracking-[-0.015em] leading-none">{p.title}</h2>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[17px] leading-relaxed">{p.line}</p>
              {p.link && <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">{p.link.label}</a>}
            </div>
          </div>
          <Slideshow slides={p.slides} title={`${p.title} slides`} />
        </section>
      ))}

      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
