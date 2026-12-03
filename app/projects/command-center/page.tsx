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
        <p className="text-[19px] leading-relaxed">One place to plan posts, turn long content into social posts, and see what&apos;s working. I built it in Claude after reading what 143 people asked for under a viral video of one. Pick who you are and try it.</p>
      </header>
      <CommandCenterDemo initialRole={role} />
    </article>
  );
}
