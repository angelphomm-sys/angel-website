import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { TrackView } from "@/components/Track";
import { KitFrame } from "@/components/KitFrame";

export const metadata: Metadata = pageMeta({
  title: "Free Kit: Build Your Own Social Media Command Center in Claude",
  description: "A free, step-by-step kit to build a social media command center in Claude: a build prompt written for your brand, setup steps, and follow-up prompts.",
  path: "/projects/command-center/kit",
});

export default function CommandCenterKitPage() {
  return (
    <article className="flex flex-col">
      <TrackView event="case_view_command-center-kit" />
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-12 pt-8 text-[13px] flex gap-2">
        <Link href="/work" className="hover:text-accent-deep">Work</Link><span>/</span>
        <Link href="/projects/command-center" className="hover:text-accent-deep">Social command center</Link><span>/</span>
        <span>Free kit</span>
      </div>
      <h1 className="sr-only">Build your own social media command center: free kit</h1>
      <KitFrame />
    </article>
  );
}
