import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { TrackView } from "@/components/Track";
import { KitFrame } from "@/components/KitFrame";

export const metadata: Metadata = pageMeta({
  title: "Social Media Command Center: Watch It Work, Then Build Your Own",
  description: "A social media command center built in Claude: plan, approve, and measure posts in one place. Watch the walkthrough, then build your own with the free kit.",
  path: "/projects/command-center",
});

// One page (Angel, 2026-12-08): the header, the walkthrough video, then the free kit. The website demo and the
// separate /kit page came off; /projects/command-center/kit redirects to #kit.
export default function CommandCenterPage() {
  return (
    <article className="flex flex-col">
      <TrackView event="case_view_command-center" />
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-12 pt-10 md:pt-14 flex flex-col gap-8">
        <div className="text-[13px] flex gap-2"><Link href="/work" className="hover:text-accent-deep">Work</Link><span>/</span><span>Social command center</span></div>
        <header className="flex flex-col gap-4 max-w-[760px]">
          <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.02em] leading-[1.04] text-balance">Social command center</h1>
          <p className="text-[19px] leading-relaxed">A social media workspace that knows your brand. It plans your posts, pulls your real numbers, and backs every idea with data. You stay the marketer: it brings the research, you make the call.</p>
        </header>
        <section aria-label="Walkthrough video" className="flex flex-col gap-3">
          <video controls playsInline preload="metadata" poster="/videos/command-center-demo-poster.jpg" className="block w-full rounded-xl border border-line bg-[#F7F7F5] shadow-[0_1px_2px_rgba(0,0,0,.05),0_8px_24px_rgba(0,0,0,.06)]">
            <source src="/videos/command-center-demo.mp4" type="video/mp4" />
          </video>
          <p className="text-[14px]">84 seconds. The walkthrough uses example data and sample photos from Pexels.</p>
        </section>
      </div>
      <section id="kit" aria-label="Free kit" className="scroll-mt-20 mt-10">
        <h2 className="sr-only">Build your own: the free kit</h2>
        <KitFrame />
      </section>
    </article>
  );
}
