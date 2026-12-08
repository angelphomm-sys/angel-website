import Image from "next/image";
import Link from "next/link";
import { TrackView } from "./Track";
import { Slideshow } from "./Slideshow";

// The Other Side Foods semester client project (fall 2026): the whole digital marketing plan on one page.
// The plan first (Now, Next, Later, Angel 2026-12-08: say plainly it's a plan with no results yet, fewer subheadings),
// then three parts, each one heading, one sentence, and an on-page slideshow of the deck (no PDF download, Angel 2026-11-30).
// Slides come from her decks: Section 1 v8, Section 2 FINAL, Section 3 Email and Social, and the welcome flow.
// Skipped: the Sources slide, the instructor "feedback applied" slide, and the thank-you slide.

const MAILCHIMP = "https://us18.campaign-archive.com/?u=ffc3fe8a4926bbada09f2c4b9&id=c34ed4ca13";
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

// The action plan, word for word from the deck's slide 21 ("Action plan: fix the basics, then get found").
// Each step names the number the brand would watch. This is a plan for the brand to run: nothing here has launched yet.
const roadmap = [
  { when: "Now", span: "first 30 days", steps: [
    ["Pick one name", "Use it on the site, title tag, Instagram, and bags.", "Branded searches"],
    ["Fix the trust gaps", "Typos, review counts, “profits” vs. “proceeds,” alt text, redirects.", "Site health score"],
    ["Open up wholesale", "Add a quote form and case pricing.", "Wholesale leads"],
  ] },
  { when: "Next", span: "60 to 90 days", steps: [
    ["Lead with the 100%", "Put the mission above the fold and on product pages.", "Conversion rate"],
    ["Write for search", "Start with “freeze dried mango” (#33 today).", "Top-10 keywords"],
    ["Post short videos", "Crunch videos and villager stories, with consent, in their own words.", "Followers, engagement"],
  ] },
  { when: "Later", span: "6 months", steps: [
    ["Add a sampler and referrals", "A 4-bag trial pack and a reward for bringing a friend.", "First orders, repeat rate"],
    ["Get on Utah shelves", "Pitch local grocers, starting with the Donuts shop.", "Wholesale revenue"],
    ["Test $50 free shipping", "Competitors start at $30 to $50.", "Average order value"],
  ] },
];

const parts = [
  { id: "research", label: "Research", title: "The research behind it", line: "Where the brand stands today: its buyers, competitors, website, and search.", slides: research },
  { id: "search", label: "Search and ads", title: "Search and ads", line: "How new buyers would find the brand: two personas, 18 target keywords, a Google search ad, a display ad, and a landing page.", slides: search, link: { href: "https://angelphommachan.my.canva.site/", label: "See the landing page ↗" } },
  { id: "email-social", label: "Email and social", title: "Email and social", line: "What keeps buyers coming back: a five-email welcome series and a week of Instagram and Facebook posts.", slides: emailSocial },
];

export function OtherSideFoodsCase() {
  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 md:px-10 py-8 md:py-10 flex flex-col gap-14">
      <TrackView event="case_view_other-side-foods" />

      <header className="flex flex-col gap-4 max-w-[760px]">
        <p className="text-[12px] font-mono font-medium uppercase tracking-[0.08em]">The Other Side Foods · Semester client project</p>
        <h1 className="text-[34px] md:text-[48px] font-display font-semibold tracking-[-0.015em] leading-[1.02] text-balance">A Digital Marketing Plan for The Other Side Foods</h1>
        <p className="text-[19px] md:text-[21px] leading-relaxed">Over a semester, I built a digital marketing plan for a Salt Lake City fruit snack brand that gives 100% of its proceeds to The Other Side Village.</p>
        <p className="text-[17px] leading-relaxed">This is a plan the brand can put into action, not a campaign that already ran, so there are no results to report yet. Every step names the number to watch once it starts. The short version: start with the name and trust fixes. They cost little and make every later step work better.</p>
      </header>

      {/* The plan up front: Now, Next, Later, from the deck's action plan slide. */}
      <section id="plan" aria-labelledby="plan-title" className="flex flex-col gap-6 scroll-mt-24">
        <h2 id="plan-title" className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">The plan</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {roadmap.map((r) => (
            <div key={r.when} className="flex flex-col gap-4 rounded-2xl border border-line p-5">
              <p className="flex items-baseline gap-2"><span className="text-[20px] font-display font-semibold">{r.when}</span><span className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-mid">{r.span}</span></p>
              <ul className="flex flex-col gap-4 list-none p-0 m-0">
                {r.steps.map(([title, line, kpi]) => (
                  <li key={title} className="flex flex-col gap-1">
                    <span className="text-[17px] font-semibold leading-snug">{title}</span>
                    <span className="text-[15px] leading-relaxed">{line}</span>
                    <span className="text-[13px] font-medium text-accent-deep">Watch: {kpi}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {parts.map((p) => (
        <section key={p.id} id={p.id} className="flex flex-col gap-6 scroll-mt-24 border-t border-line pt-10">
          <div className="flex flex-col gap-3 max-w-[760px]">
            <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">{p.title}</h2>
            <div className="flex flex-col gap-2">
              <p className="text-[17px] leading-relaxed">{p.line}</p>
              {p.link && <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">{p.link.label}</a>}
            </div>
          </div>
          <Slideshow slides={p.slides} title={`${p.title} slides`} />
        </section>
      ))}

      {/* Email 1 as built in Mailchimp, captured from its live campaign archive page (Angel, 2026-12-02). */}
      <section id="email" className="grid gap-6 md:grid-cols-[minmax(0,1fr)_480px] md:gap-10 md:items-start scroll-mt-24 border-t border-line pt-10">
        <div className="flex flex-col gap-3 md:sticky md:top-24">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">The welcome email</h2>
          <div className="flex flex-col gap-2">
            <p className="text-[17px] leading-relaxed">Email 1 of the welcome series, built in Mailchimp. It delivers the 10% off code, shows the best sellers, and links to the brand&rsquo;s impact story.</p>
            <a href={MAILCHIMP} target="_blank" rel="noopener noreferrer" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">See it in Mailchimp ↗</a>
          </div>
        </div>
        <div className="w-full max-w-[480px] mx-auto md:mx-0 max-h-[760px] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-mist" tabIndex={0} aria-label="The welcome email, scroll to read">
          <Image src={img("welcome-email")} alt="The Other Side Foods welcome email: Welcome to The Other Side, a 10% off code WELCOME10, why you'll love it, four best sellers, a customer review, and Every Bag Rebuilds Lives with a See Our Impact button" width={1200} height={6609} sizes="480px" quality={90} className="block w-full h-auto" />
        </div>
      </section>

      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
