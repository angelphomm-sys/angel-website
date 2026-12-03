"use client";
import { useState } from "react";
import { roles, routes, getRole, industries, defaultIndustry, connectorsFor, KIT_URL, LINKEDIN_POST_URL, type RoleId, type IndustryId } from "@/lib/command-center";
import { track } from "@/lib/analytics";

// Role picker -> the demo (a static page in /public, framed so its own styles stay separate) and a data guide for that role.
export function CommandCenterDemo({ initialRole }: { initialRole?: string }) {
  const [roleId, setRoleId] = useState<RoleId>(getRole(initialRole).id);
  const [industry, setIndustry] = useState<IndustryId>(defaultIndustry[getRole(initialRole).id]);
  const role = getRole(roleId);
  const pick = (id: RoleId) => {
    setRoleId(id);
    setIndustry(defaultIndustry[id]);
    track(`cta_cc_role_${id}`);
    const u = new URL(window.location.href); u.searchParams.set("role", id); window.history.replaceState(null, "", u);
  };
  const demoSrc = `/command-center/demo.html?role=${role.id}`;

  return (
    <div className="flex flex-col gap-14">
      <section aria-labelledby="who" className="flex flex-col gap-4">
        <h2 id="who" className="text-[15px] font-semibold">I&apos;m a</h2>
        <div role="radiogroup" aria-labelledby="who" className="grid grid-cols-2 md:flex md:flex-wrap gap-2">
          {roles.map((r) => (
            <button key={r.id} type="button" role="radio" aria-checked={r.id === role.id} onClick={() => pick(r.id)}
              className={`h-full rounded-lg border px-3 md:px-4 py-2.5 text-left transition-colors ${r.id === role.id ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>
              <span className="block text-[15px] font-semibold leading-tight">{r.label}</span>
              <span className={`block text-[13px] leading-snug ${r.id === role.id ? "text-white" : "text-ink"}`}>{r.who}</span>
            </button>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,.05),0_8px_24px_rgba(0,0,0,.06)]">
          <iframe key={role.id} src={demoSrc} title={`Command center demo for ${role.sample}`} className="block w-full h-[720px] md:h-[780px]" loading="lazy" />
        </div>
        <p className="text-[14px]">You&apos;re looking at {role.sample} with example data. Click anything. <a href={demoSrc} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-accent-deep">Open it full screen</a></p>
      </section>

      <section aria-labelledby="data" className="flex flex-col gap-5">
        <div className="flex flex-col gap-2 max-w-[680px]">
          <h2 id="data" className="text-h3 font-display font-semibold tracking-[-0.015em] leading-tight">Getting your real numbers in</h2>
          <p className="text-[17px] leading-relaxed">{role.uses} There are three ways to bring your numbers in. For {role.plural}, the best starting point is <strong>{routes[role.best].name}</strong>.</p>
        </div>
        <ol className="grid gap-3 md:grid-cols-3">
          {role.order.map((id) => {
            const best = id === role.best;
            return (
              <li key={id} className={`rounded-xl border p-5 flex flex-col gap-2 ${best ? "border-ink border-2" : "border-line"}`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-semibold">{routes[id].name}</h3>
                  {best && <span className="text-[12px] font-semibold rounded-full bg-ink text-white px-2.5 py-0.5">Start here</span>}
                </div>
                <p className="text-[13px] font-medium">{routes[id].effort}</p>
                <p className="text-[15px] leading-relaxed">{routes[id].what}</p>
                <p className="text-[15px] leading-relaxed border-t border-line pt-3 mt-1">{role.notes[id]}</p>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-2">
            <h3 className="text-[19px] font-semibold">Which tool to connect</h3>
            <p className="text-[15px] leading-relaxed max-w-[680px]">It depends on your business and where you post. Pick the closest match. Each of these is in Claude&apos;s connector directory.</p>
          </div>
          <div role="radiogroup" aria-label="Kind of business" className="flex flex-wrap gap-2">
            {industries.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={x.id === industry} onClick={() => { setIndustry(x.id); track(`cta_cc_industry_${x.id}`); }}
                className={`rounded-full border px-3.5 py-1.5 text-[14px] font-medium ${x.id === industry ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{x.label}</button>
            ))}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {connectorsFor(role.id, industry).map((c) => (
              <li key={c.name} className="rounded-xl border border-line p-4 flex flex-col gap-1.5">
                <span className="text-[16px] font-semibold">{c.name}</span>
                <span className="text-[14px] leading-relaxed">{c.covers}</span>
                <span className="text-[14px] leading-relaxed font-medium">{c.fit}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px]">Plans and prices change, so check each tool&apos;s site. Listed December 2026.</p>
        </div>
        <div className="rounded-xl bg-[#F6F6F6] p-5 flex flex-col gap-2 max-w-[760px]">
          <h3 className="text-[15px] font-semibold">Before you connect</h3>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-[15px] leading-relaxed">{role.watch.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>

      <section aria-labelledby="kit" className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end border-t border-line pt-10">
        <div className="flex flex-col gap-3 max-w-[640px]">
          <h2 id="kit" className="text-h3 font-display font-semibold tracking-[-0.015em] leading-tight">Build your own</h2>
          <p className="text-[17px] leading-relaxed">The free kit asks about your brand, then writes a build prompt for Claude. You also get:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-[16px] leading-relaxed">
            <li>setup steps for Metricool and Claude</li>
            <li>seven follow-up prompts: add your voice, check numbers, a weekly review, and more</li>
            <li>answers to the questions people ask first, like cost and where it lives</li>
          </ul>
        </div>
        <a href={KIT_URL} target="_blank" rel="noopener" onClick={() => track("cta_cc_kit")} className="inline-flex justify-center rounded-full bg-accent text-white font-semibold px-6 py-3 hover:bg-accent-deep">Get the free kit</a>
      </section>

      {/* Hidden until LINKEDIN_POST_URL is set in lib/command-center.ts. */}
      {LINKEDIN_POST_URL && (
        <section aria-labelledby="fb" className="flex flex-col gap-2 border-t border-line pt-10 max-w-[640px]">
          <h2 id="fb" className="text-h3 font-display font-semibold tracking-[-0.015em] leading-tight">What would make it more useful?</h2>
          <p className="text-[17px] leading-relaxed">Tell me in the comments on <a href={LINKEDIN_POST_URL} target="_blank" rel="noopener" onClick={() => track("cta_cc_linkedin")} className="underline underline-offset-2 hover:text-accent-deep">my LinkedIn post</a>. I read every one and build from them.</p>
        </section>
      )}
    </div>
  );
}
