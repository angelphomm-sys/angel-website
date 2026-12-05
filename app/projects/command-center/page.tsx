import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { TrackView } from "@/components/Track";
import { CommandCenterDemo } from "@/components/CommandCenterDemo";

export const metadata: Metadata = pageMeta({
  title: "Social Media Command Center: Try It, Then Build Your Own",
  description: "A free social media command center built in Claude. Try the demo for your role, see how to get your real numbers in, and get the prompts to build your own.",
  path: "/projects/command-center",
});

export default async function CommandCenterPage({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role } = await searchParams;
  return (
    <article className="mx-auto max-w-[1240px] px-5 md:px-12 py-10 md:py-14 flex flex-col gap-10">
      <TrackView event="case_view_command-center" />
      <div className="text-[13px] flex gap-2"><Link href="/work" className="hover:text-accent-deep">Work</Link><span>/</span><span>Social command center</span></div>
      <header className="flex flex-col gap-4 max-w-[760px]">
        <h1 className="text-[38px] md:text-[56px] font-display font-semibold tracking-[-0.02em] leading-[1.04] text-balance">Social command center</h1>
        <p className="text-[19px] leading-relaxed">A social media workspace that knows your brand. It plans your posts, pulls your real numbers, and backs every idea with data. You stay the marketer: it brings the research, you make the call.</p>
      </header>
      <section aria-label="Why use it" className="grid gap-3 md:grid-cols-3">
        {[
          ["One place, not four", "Most teams keep the plan in Notion, the numbers in a scheduler, and the brand guide in a doc. This puts them side by side."],
          ["Ideas with proof", "Every suggestion shows what's behind it: search demand, standout posts in your industry, or your own best results."],
          ["Your brand, not generic AI", "Drafts follow your positioning, persona, and voice rules. Nothing goes out until you approve it."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl border border-line p-5 flex flex-col gap-1.5">
            <h2 className="text-[17px] font-semibold">{t}</h2>
            <p className="text-[15px] leading-relaxed">{d}</p>
          </div>
        ))}
      </section>
      <p className="text-[15px] -mt-4">Free to build in Claude. Pick who you are and try the demo.</p>
      <CommandCenterDemo initialRole={role} />
    </article>
  );
}
