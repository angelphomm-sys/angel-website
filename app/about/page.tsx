import type { Metadata } from "next";
import { abs, pageMeta, person } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { YouTube } from "@/components/Media";
import { TrackLink } from "@/components/Track";
import { Shelf } from "@/components/Shelf";
import { Screen } from "@/components/Screen";
import { shelf } from "@/lib/shelf";
import { ResumeButton, ResumePreview } from "@/components/ResumePreview";

export const metadata: Metadata = pageMeta({ title: "About Angel Phommachan · Digital Marketing Specialist in Utah", absolute: true, description: "Angel Phommachan is a first-generation digital marketing specialist in Utah who works across search, email, social, and content.", path: "/about" });

// A section: the title, then the content. `tone` turns it into a full-width band (Jazzberry or black, white type)
// so the page reads in blocks instead of one long column of text.
type Tone = "plain" | "jazz" | "ink";
function Section({ title, aside, children, id, tone = "plain" }: { title: string; aside?: React.ReactNode; children: React.ReactNode; id?: string; tone?: Tone }) {
  const inner = (
    <section id={id} className={`${tone === "plain" ? "pt-12 pb-8" : "py-14 md:py-20"} flex flex-col gap-6 scroll-mt-20`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-h2 font-display font-semibold leading-none">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
  if (tone === "plain") return inner;
  return (
    <div className={`relative left-1/2 -ml-[50vw] w-screen my-8 ${tone === "jazz" ? "bg-red" : "bg-night"} text-cream`}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-20">{inner}</div>
    </div>
  );
}

// A slow ticker of what I do, between the intro and the values: a visual break, not new information.
function Ticker({ items }: { items: string[] }) {
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center whitespace-nowrap text-[28px] md:text-[40px] font-display font-semibold tracking-[-0.02em]">
          {t}<span className="mx-6 md:mx-10 inline-block size-3 md:size-4 rounded-full bg-red" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative left-1/2 -ml-[50vw] w-screen bg-night text-cream overflow-hidden py-6 md:py-8 mt-6 -mb-8">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="ticker flex w-max" aria-hidden="true">{row(true)}{row(true)}</div>
    </div>
  );
}

// Kept short on purpose (2026-11-29, Angel's call): the intro with two calls to action, then what I bring to a team.
// Contact lives on /contact. Experience, certifications, and stack came off this page.
// The résumé is back as a small preview that opens a full view with the PDF download (Angel, 2026-12-04).

// Six skill areas employers list for digital marketing roles (analytics, AI, content, social), each tied to the résumé or a page on this site.
const bring = [
  { title: "SEO", line: "I find what people are searching for, plan content around it, and write and optimize blog posts so search engines and readers can find them." },
  { title: "Social media strategy", line: "Strategy and content for Instagram, LinkedIn, and YouTube, for both B2B and consumer brands." },
  { title: "Performance analysis and testing", line: "I run YouTube ad A/B tests, read the campaign data, and use what I learn to refine the creative." },
  { title: "AI and building", line: "I build Claude skills, workflows, and tools: a blog writer and reviewer for my agency, this website, and a social command center in progress." },
  { title: "Photo and video production", line: "I ran a portrait photography business from 2018 to 2026, so I can shoot and edit the photos and video a campaign needs." },
  { title: "Campaign and event marketing", line: "I take campaigns from concept to delivery, including game-day marketing for UVU Athletics." },
];

// My values (Angel, 2026-12-08): what she stands for, in general, in her own words. No links, on purpose.
const commitments = [
  { pillar: "Social impact", head: "Leave people better off.", line: "Marketing can move attention and money toward people who need it. I want my work to do that wherever it can." },
  { pillar: "Curiosity", head: "Ask why before how.", line: "I want to understand what makes something work before I build on it, and I keep learning as the tools change." },
  { pillar: "Community", head: "Build with the people you serve.", line: "The best ideas come from inside a community, not from a brand talking at it." },
  { pillar: "Authenticity", head: "Say what's true.", line: "I share what I did, what I didn't, and what I'm still learning. Trust is built in the details." },
];

export default function About() {
  const videoId = process.env.NEXT_PUBLIC_ABOUT_VIDEO_ID;
  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-20">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", url: abs("/about"), mainEntity: person }} />
      {/* 5 about me: the intro, two calls to action, and the video left; the portrait right */}
      <section className="grid gap-8 lg:grid-cols-[1fr_400px] lg:gap-12 items-center py-6 md:py-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-hero font-display font-semibold leading-[1.02] tracking-[-0.015em]">About me</h1>
            <div className="flex flex-col gap-4 text-[18px] md:text-[19px] leading-relaxed max-w-[600px]">
              <p>I&rsquo;m Angel Phommachan, a digital marketing specialist in Utah working across search, email, social, and content.</p>
              <p>I&rsquo;m first generation, and I&rsquo;ll graduate with a B.S. in Digital Marketing from Utah Valley University in May 2027. I&rsquo;ve done marketing for a B2B supply chain company, an online rental marketplace, UVU Athletics, a scholarship program, and local businesses through a campus agency. From 2018 to 2026, I also ran my own portrait photography business.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <TrackLink event="cta_about_contact" href="/contact" className="bg-accent text-cream rounded-full px-6 py-3.5 text-[15px] font-semibold hover:bg-accent-deep transition-colors whitespace-nowrap">Let&rsquo;s talk →</TrackLink>
            <ResumeButton className="rounded-full px-6 py-3.5 text-[15px] font-semibold border-2 border-ink hover:bg-ink hover:text-cream transition-colors whitespace-nowrap" />
          </div>
          {/* The 60-second video, once it exists. Nothing shows until NEXT_PUBLIC_ABOUT_VIDEO_ID is set. */}
          {videoId && (
            <div id="video" className="scroll-mt-24 w-full max-w-[400px]">
              <YouTube id={videoId} title="About Angel Phommachan" />
            </div>
          )}
        </div>
        <div className="relative w-full max-w-[400px] mx-auto lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[280px] rounded-b-3xl bg-mist">
            <Image src="/images/me/about.jpg" alt="Angel Phommachan smiling in a light blue cardigan against a plain wall" fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <Ticker items={bring.map((b) => b.title)} />

      {/* My values: a Jazzberry band, four columns, each a big number, a short promise, and one line. */}
      <Section title="My values" id="values" tone="jazz">
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 list-none p-0 m-0">
          {commitments.map((c, i) => (
            <li key={c.pillar} className="reveal flex flex-col gap-3" style={{ ["--i" as string]: i }}>
              <span className="text-[56px] md:text-[72px] font-display font-semibold leading-none tracking-[-0.04em] tabular-nums text-cream/35">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] border-t border-cream/40 pt-3">{c.pillar}</span>
              <h3 className="text-[26px] font-display font-semibold tracking-[-0.02em] leading-tight">{c.head}</h3>
              <p className="text-[17px] leading-relaxed">{c.line}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* What I bring: six cards on the haze ground, each a number, a skill, and one line. */}
      <Section title="What I bring to a team">
        <ol className="grid gap-4 md:gap-5 sm:grid-cols-2 lg:grid-cols-3 list-none p-0 m-0">
          {bring.map((b, i) => (
            <li key={b.title} className="reveal group flex flex-col gap-3 rounded-2xl bg-card border border-line p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)]" style={{ ["--i" as string]: i % 3 }}>
              <span className="text-[32px] font-display font-semibold leading-none tracking-[-0.03em] text-red tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[21px] font-display font-semibold tracking-[-0.015em] leading-tight">{b.title}</h3>
              <p className="text-[16px] leading-relaxed">{b.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="My résumé" id="resume">
        <ResumePreview />
      </Section>

      {/* Photography: moved off the main nav onto About (Angel, 2026-12-04). Four shots that open the full gallery. */}
      <Section title="Photography" id="photography" tone="ink" aside={<TrackLink event="cta_about_photography" href="/photography" className="hit text-[15px] font-semibold border-b-2 border-red hover:border-cream">See the photos →</TrackLink>}>
        <p className="text-[17px] leading-relaxed max-w-[600px]">I ran my own portrait photography business, Prime Collectives, from 2018 to 2026.</p>
        <TrackLink event="cta_about_photography_grid" href="/photography" className="grid grid-cols-2 md:grid-cols-4 gap-3" aria-label="See my photography">
          {[
            ["/images/photography/couple-veah-cade-sunset-proposal.jpg", "Proposal on the rocks at sunset as a wave breaks behind the couple"],
            ["/images/photography/senior-pink-dress-wildflowers.jpg", "Senior in a pink maxi dress walking through tall grass and yellow wildflowers"],
            ["/images/photography/portrait-snowy-path.jpg", "Portrait on a snow-dusted path between bare trees"],
            ["/images/photography/senior-cowgirl-desert.jpg", "Senior in a cowboy hat and light blue sundress in red rock desert"],
          ].map(([src, alt]) => (
            <span key={src} className="reveal relative block aspect-[3/4] overflow-hidden rounded-xl bg-night">
              <Image src={src} alt={alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover hover:scale-[1.03] transition-transform duration-300" />
            </span>
          ))}
        </TrackLink>
      </Section>


      {/* What shapes how I think: the books on my shelf, then the films on my screen (back 2026-12-08), each opening to a favorite quote. */}
      <Section title="What shapes how I think" id="shelf">
        <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em]">On my shelf</h3>
        <Shelf books={shelf.filter((b) => b.kind === "book")} />
        <h3 id="screen" className="text-[13px] font-semibold uppercase tracking-[0.08em] mt-6 scroll-mt-24">On my screen</h3>
        <Screen picks={shelf.filter((b) => b.kind === "film" || b.kind === "show")} />
      </Section>
    </div>
  );
}
