import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { TrackView } from "@/components/Track";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Social Media Command Center: In Progress",
    description: "A social media workspace Angel Phommachan is building in Claude, for planning posts, client approvals, and results in one place. Coming soon.",
    path: "/projects/command-center",
  }),
  robots: { index: false, follow: true },
};

// In progress (Angel, 2026-12-08): off the portfolio until it's fully done. The walkthrough video, the website demo,
// and the kit came off the site; their files live in ~/projects/command-center and in git history (e397fd5).
// /projects/command-center/kit redirects here. Bring the page back to the sitemap and index when it launches.
export default function CommandCenterPage() {
  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 md:px-10 pt-10 md:pt-14 pb-16 flex flex-col gap-8">
      <TrackView event="case_view_command-center" />
      <div className="text-[13px] flex gap-2"><Link href="/work" className="hover:text-accent-deep">Work</Link><span>/</span><span>Social command center</span></div>
      <header className="flex flex-col gap-4 max-w-[760px]">
        <span className="self-start rounded-full bg-red text-cream px-3 py-1 font-mono text-[12px] font-medium uppercase tracking-[0.08em]">In progress</span>
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.02em] leading-[1.04] text-balance">Social command center</h1>
        <p className="text-[19px] leading-relaxed">A tool I&rsquo;m building in Claude for social media managers. It keeps planning, client approvals, and results in one place, and it learns your brand so the ideas sound like you.</p>
        <p className="text-[17px] leading-relaxed">I&rsquo;m testing it now. It goes up here when it&rsquo;s ready.</p>
      </header>
      <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-mist">
        <Image src="/images/work/command-center-poster.jpg" alt="A first look at the social command center's home screen" fill sizes="(min-width: 1120px) 1040px, 100vw" className="object-cover object-left-top blur-[2px] scale-[1.02]" />
        <span className="absolute inset-0 grid place-items-center bg-cream/40">
          <span className="rounded-full bg-ink text-cream px-5 py-2.5 text-[15px] font-semibold">Coming soon</span>
        </span>
      </div>
      <Link href="/work" className="hit self-start text-[15px] font-semibold border-b-2 border-accent hover:text-accent-deep">← Back to all work</Link>
    </article>
  );
}
