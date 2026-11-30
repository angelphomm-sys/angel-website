import type { Metadata } from "next";
import { abs, pageMeta, person } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import { YouTube } from "@/components/Media";
import { Stack, Certifications } from "@/components/Stack";
import { ResumePreview } from "@/components/ResumePreview";
import { TrackLink } from "@/components/Track";
import { ContactForm } from "@/components/ContactForm";
import { Shelf } from "@/components/Shelf";
import { shelf } from "@/lib/shelf";
import { testimonials } from "@/lib/testimonials";
import { BrandMark } from "@/components/Logo";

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

// The hello page already says what I do and shows the work. This page holds the rest: where I am from,
// what I believe (the mission and four values from lib/site.ts, each with its proof), the proof on paper, and the résumé.

// Four strengths, each one sentence, each traceable to the résumé or a page on this site.
const bring = [
  { title: "SEO content, from brief to post", line: "I research keywords in Ahrefs, write the content brief, and turn it into a post that answers what people search for." },
  { title: "Social made for each platform", line: "I've run Instagram, LinkedIn, and YouTube for B2B and consumer brands, including a recurring video series." },
  { title: "A camera on every project", line: "Eight years of running a photography business means I can shoot the photos and video a campaign needs." },
  { title: "Projects that ship on time", line: "I build templates, asset libraries, and timelines so the work gets delivered on schedule." },
];

// Marketing roles from the résumé (public/Angel_Phommachan_Resume.pdf), newest first.
const experience = [
  { now: true, dates: "Aug 2026 – now", org: "Hope Scholars Program, UVU", role: "Marketing and Operations Intern", line: "Photography, scholar interview features, and marketing that shows donors the program's impact." },
  { now: true, dates: "Aug 2026 – now", org: "Green House Sales & Marketing", role: "Digital Marketing Specialist", line: "SEO blog content and social media content briefs for small and medium-sized local businesses." },
  { now: true, dates: "Sep 2026 – now", org: "UVU Athletics", role: "Marketing and Fan Experience Assistant", line: "Game-day marketing and campaigns built to raise attendance, ticket sales, and campus engagement." },
  { now: false, dates: "Aug – Nov 2025", org: "Yoodlize", role: "Marketing and Operations Intern", line: "Instagram and YouTube, plus YouTube ad campaigns and A/B tests to refine creative." },
  { now: false, dates: "Mar – Aug 2025", org: "Shyft", role: "Marketing Intern", line: "LinkedIn, Instagram, and YouTube for a B2B supply chain audience, including a recurring video series." },
  { now: false, dates: "2018 – 2026", org: "Prime Collectives", role: "Freelance Photographer", line: "My own photography business, from booking and shoot planning through editing and delivery." },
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
            <p className="text-[21px] md:text-[24px] font-display font-semibold leading-snug tracking-[-0.015em] max-w-[600px]">Hi, I&rsquo;m Angel. I write it, shoot it, build it, and check the number.</p>
            <div className="flex flex-col gap-4 text-[18px] md:text-[19px] leading-relaxed max-w-[600px]">
              <p>I&rsquo;m a digital marketing specialist in Utah, working across search, email, social, and content. I like marketing that gives people a clear reason to show up.</p>
              <p>I&rsquo;m finishing my B.S. in Digital Marketing at Utah Valley University&rsquo;s Woodbury School of Business, and I&rsquo;m the first in my family to go to college. I&rsquo;ve done marketing for a B2B supply chain company, an online rental marketplace, UVU Athletics, a scholarship program, and local businesses through a campus agency. I also ran my own photography business for eight years.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <TrackLink event="cta_about_contact" href="#contact" className="bg-accent text-cream rounded-full px-6 py-3.5 text-[15px] font-semibold hover:bg-accent-deep transition-colors whitespace-nowrap">Let&rsquo;s talk →</TrackLink>
            <TrackLink event="resume_download" href="/Angel_Phommachan_Resume.pdf" download className="rounded-full px-6 py-3.5 text-[15px] font-semibold border-2 border-ink hover:bg-ink hover:text-cream transition-colors whitespace-nowrap">Download my résumé ↓</TrackLink>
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

      {/* Where I've been: the résumé's marketing roles, newest first, one line each. */}
      <Section title="Where I’ve been">
        <ol className="list-none p-0 m-0 flex flex-col border-l-2 border-line ml-1.5">
          {experience.map((e) => (
            <li key={e.org + e.role} className="relative pl-6 pb-7 last:pb-0">
              <span aria-hidden="true" className={`absolute -left-[7px] top-2 w-3 h-3 rounded-full ${e.now ? "bg-red" : "bg-line"}`} />
              <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em]">{e.dates}</p>
              <h3 className="text-[19px] font-display font-semibold tracking-[-0.015em] leading-tight mt-1">{e.org}</h3>
              <p className="text-[15px] font-semibold">{e.role}</p>
              <p className="text-[16px] leading-relaxed max-w-[620px] mt-1">{e.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      {testimonials.length > 0 && (
        <Section title="In their words">
          <div className={`grid gap-6 ${testimonials.length > 1 ? "md:grid-cols-2" : ""}`}>
            {testimonials.map((q) => (
              <figure key={q.name} className="m-0 flex flex-col gap-3">
                <blockquote className="m-0 text-[19px] md:text-[21px] font-semibold leading-snug tracking-[-0.015em]">&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption className="text-[14px]"><span className="font-bold">{q.name}</span> · {q.role}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section title="Certified">
        <Certifications />
      </Section>

      <Section title="The stack">
        <Stack />
      </Section>

      {/* What shapes how I think: the books on my shelf, each opening to a favorite quote and what it taught me. */}
      <Section title="What shapes how I think" id="shelf">
        <Shelf books={shelf.filter((b) => b.kind === "book")} />
      </Section>

      {/* Off the clock: hobbies from her own TikTok, a photo, and a second way to reach out. */}
      <Section title="Off the clock">
        <div className="grid gap-8 md:grid-cols-[1fr_280px] md:items-center">
          <div className="flex flex-col gap-4 text-[18px] leading-relaxed max-w-[600px]">
            <p>When I&rsquo;m not working, I&rsquo;m usually making something. I crochet scarves and hoods, sew thrift flips, bake, and 3D print desk decor. My crochet hooded scarf video on TikTok reached 237.8K views.</p>
            <p>I also love camping and cooking over charcoal, and I studied entrepreneurship in Italy in 2026.</p>
          </div>
          <div className="relative w-full max-w-[280px] aspect-[4/5] overflow-hidden rounded-3xl bg-mist mx-auto md:mx-0">
            <Image src="/images/me/lake.jpg" alt="Angel Phommachan smiling on a lakeshore trail with mountains and blue sky behind her" fill sizes="280px" className="object-cover" />
          </div>
        </div>
      </Section>

      <Section title="Say hi" id="contact">
        <div className="max-w-[640px]"><ContactForm /></div>
      </Section>

      <Section title="On paper">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <TrackLink event="resume_download" href="/Angel_Phommachan_Resume.pdf" download className="self-start bg-accent text-cream rounded-full px-6 py-3.5 text-[15px] font-semibold hover:bg-accent-deep transition-colors whitespace-nowrap">Download my résumé (PDF) ↓</TrackLink>
          <a href="/Angel_Phommachan_Resume.pdf" target="_blank" rel="noopener noreferrer" className="hit text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">Open full size ↗</a>
        </div>
        <ResumePreview />
      </Section>
    </div>
  );
}
