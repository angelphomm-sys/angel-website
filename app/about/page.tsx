import type { Metadata } from "next";
import { abs, pageMeta, person } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { YouTube } from "@/components/Media";
import { TrackLink } from "@/components/Track";
import { Shelf } from "@/components/Shelf";
import { Screen } from "@/components/Screen";
import { shelf } from "@/lib/shelf";
import { BrandMark } from "@/components/Logo";
import { ResumeButton, ResumePreview } from "@/components/ResumePreview";

export const metadata: Metadata = pageMeta({ title: "About Angel Phommachan · Digital Marketing Specialist in Utah", absolute: true, description: "Angel Phommachan is a first-generation digital marketing specialist in Utah who works across search, email, social, and content.", path: "/about" });

// Mirrors the home page's local Section: the brand asterisk, the title, then the content.
function Section({ title, aside, children, id }: { title: string; aside?: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="pt-12 pb-8 flex flex-col gap-5 scroll-mt-20">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-h2 font-display font-semibold leading-none"><BrandMark variant="asterisk" className="h-[0.55em] text-red" />{title}</h2>
        {aside}
      </div>
      {children}
    </section>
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
  { title: "AI and building", line: "I build Claude skills, workflows, and tools: a blog writer and reviewer for my agency, this website, and a social command center in progress. I check every output myself." },
  { title: "Photo and video production", line: "Eight years as a professional photographer. I shoot and edit the photos and video a campaign needs." },
  { title: "Campaign and event marketing", line: "I take campaigns from concept to delivery, including game-day marketing for UVU Athletics." },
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
              <p>I&rsquo;m first generation, and I&rsquo;ll graduate with a B.S. in Digital Marketing from Utah Valley University in May 2027. I&rsquo;ve done marketing for a B2B supply chain company, an online rental marketplace, UVU Athletics, a scholarship program, and local businesses through a campus agency. I also ran my own photography business for eight years.</p>
              <p>I build with AI, too. I coded this website in Claude Code, built Claude skills my agency team used to draft and fact-check client blogs, and I&rsquo;m building a social media command center now.</p>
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

      {/* What I bring: four numbered strengths, each backed by work on this site or the résumé. */}
      <Section title="What I bring to a team">
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-2 list-none p-0 m-0">
          {bring.map((b, i) => (
            <li key={b.title} className="flex gap-4">
              <span className="font-mono text-[14px] font-medium text-red pt-1.5 w-6 shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[21px] font-display font-semibold tracking-[-0.015em] leading-tight">{b.title}</h3>
                <p className="text-[17px] leading-relaxed max-w-[480px]">{b.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="My résumé" id="resume">
        <ResumePreview />
      </Section>

      {/* Photography: moved off the main nav onto About (Angel, 2026-12-04). Four shots that open the full gallery. */}
      <Section title="Photography" id="photography" aside={<TrackLink event="cta_about_photography" href="/photography" className="text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">See the photos →</TrackLink>}>
        <p className="text-[17px] leading-relaxed max-w-[600px]">I ran my own portrait photography business for eight years.</p>
        <TrackLink event="cta_about_photography_grid" href="/photography" className="grid grid-cols-2 md:grid-cols-4 gap-3" aria-label="See my photography">
          {[
            ["/images/photography/couple-veah-cade-sunset-proposal.jpg", "Proposal on the rocks at sunset as a wave breaks behind the couple"],
            ["/images/photography/senior-pink-dress-wildflowers.jpg", "Senior in a pink maxi dress walking through tall grass and yellow wildflowers"],
            ["/images/photography/portrait-snowy-path.jpg", "Portrait on a snow-dusted path between bare trees"],
            ["/images/photography/senior-cowgirl-desert.jpg", "Senior in a cowboy hat and light blue sundress in red rock desert"],
          ].map(([src, alt]) => (
            <span key={src} className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-mist">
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
