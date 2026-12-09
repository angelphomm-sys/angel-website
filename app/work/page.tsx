import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ProjectList } from "@/components/ProjectList";
import { disciplines, type Discipline } from "@/lib/site";
import { work } from "@/lib/work";
import { ShippedPostsRow } from "@/components/ShippedPostsRow";
import { FlowerTitle } from "@/components/FlowerTitle";

export const metadata: Metadata = pageMeta({ title: "Marketing Portfolio: Campaigns, Email, and Content", absolute: true, description: "Work I planned and built, sorted by channel: Google Ads for a Thai restaurant, spec emails for a coffee shop, a Lao New Year concept, and a landing page.", path: "/work" });

// Groups in `disciplines` order, only for disciplines that have work. Photography lives on its own page (in the nav), not here.
// ?type= and ?lane= are no longer read, so old links land on the full page.
const groups = (Object.keys(disciplines) as Discipline[])
  .filter((d) => d !== "photography")
  .map((d) => ({ d, items: work.filter((w) => w.discipline === d) }))
  .filter((g) => g.items.length > 0);

// Compact on purpose: each group is a short header over one row whose height is set by its fixed-ratio image,
// so two full rows fit a 1280x800 screen and each card fits one phone screen.
export default function Work() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-20 py-6 md:py-8 flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h1 className="text-h1 font-display font-semibold tracking-[-0.015em] leading-none"><FlowerTitle text="Work" /></h1>
      </div>
      {groups.filter(({ d }) => d !== "events").map(({ d, items }) => (
        <section key={d} id={d} className="pt-8 pb-6 flex flex-col gap-4 scroll-mt-20">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">{disciplines[d]}</h2>
          <ProjectList items={items} />
        </section>
      ))}
      {/* Social: two Shyft posts in the phone, then live embeds from Rock Born Studio, Prime Collectives, TikTok, and LinkedIn. (The spec posts for Ghia, Graza, and Fishwife came off 2026-10-13.) */}
      <section id="social" className="pt-8 pb-6 flex flex-col gap-4 scroll-mt-20">
        <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">Social</h2>
        <ShippedPostsRow />
      </section>
      {/* Events last: the Lao New Year concept closes the page. */}
      {groups.filter(({ d }) => d === "events").map(({ d, items }) => (
        <section key={d} id={d} className="pt-8 pb-6 flex flex-col gap-4 scroll-mt-20">
          <h2 className="text-h3 font-display font-semibold tracking-[-0.015em] leading-none">{disciplines[d]}</h2>
          <ProjectList items={items} />
        </section>
      ))}
    </div>
  );
}
