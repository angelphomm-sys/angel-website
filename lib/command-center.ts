// Social command center: the role guide shown on /projects/command-center.
// Facts checked 2026-12-02: Metricool help center (connector works on every Metricool plan, Free = 30 days of
// analytics and 20 scheduled posts a month; Claude Free = one connector at a time), Supermetrics' source list
// (includes Sprout Social and Sprinklr), Meta's App Review docs for the Instagram API, and LinkedIn's
// Community Management API access docs (application review + verified company page).

export const KIT_URL = "https://claude.ai/artifact/2UUYAs7fnbVttXdgGKRuYB";
export const LIVE_URL = "https://claude.ai/artifact/8kRrjX8GDyujyWvtUeYJVh";
// Set once the LinkedIn post is live. Until then the page shows a pending note.
export const LINKEDIN_POST_URL = "";

export type RouteId = "connector" | "export" | "api";
export type RoleId = "creator" | "business" | "inhouse" | "agency";

export const routes: Record<RouteId, { name: string; what: string; effort: string }> = {
  connector: { name: "Connect a tool", what: "Claude plugs into a tool like Metricool. You sign in once, and it reads your numbers for you.", effort: "About 10 minutes, no code" },
  export: { name: "Upload a file", what: "Download a report from Instagram, LinkedIn, or your social tool, then upload it to Claude.", effort: "A few minutes each time" },
  api: { name: "Build a direct line", what: "A developer connects your own app straight to the platform's data, called an API.", effort: "Needs a developer and platform approval" },
};

export type Role = {
  id: RoleId;
  label: string;
  who: string;
  sample: string;
  best: RouteId;
  order: RouteId[];
  notes: Record<RouteId, string>;
  watch: string[];
};

export const roles: Role[] = [
  {
    id: "creator", label: "Creator", who: "You post for yourself.", sample: "a sample beauty creator",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Metricool's free plan covers Instagram, TikTok, and Facebook. Add Metricool in Claude's Connectors and you're set.",
      export: "Instagram and TikTok let you download your own stats. Fine for a one-time look, but you redo it every time.",
      api: "Not worth it for your own accounts. It takes a developer, and Meta reviews the app first.",
    },
    watch: ["Instagram has to be a Creator or Business account.", "Claude's free plan runs one connector at a time.", "New account? Post steadily for a few weeks before reading much into the numbers."],
  },
  {
    id: "business", label: "Small business owner", who: "You run the business and the social.", sample: "a sample coffee shop",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Metricool's free plan covers Instagram, Facebook, and TikTok with 30 days of history. That's enough for a monthly check-in.",
      export: "Works if you only check numbers once a month.",
      api: "Skip it unless you already pay a developer.",
    },
    watch: ["Connect the business's own accounts, not your personal ones.", "LinkedIn may need a paid Metricool plan. Check before you count on it.", "Metricool's free plan schedules up to 20 posts a month."],
  },
  {
    id: "inhouse", label: "In-house social team", who: "You manage a company's accounts.", sample: "a sample skincare brand's team",
    best: "export", order: ["export", "connector", "api"],
    notes: {
      export: "Download a report from the tool your team already uses and upload it to Claude. No IT setup, and you choose exactly what's shared.",
      connector: "If your team uses Sprout Social or Sprinklr, the Supermetrics connector can pull from them into Claude. It's a paid tool, so it needs budget approval.",
      api: "Your developers can connect Instagram or LinkedIn directly. Meta reviews the app before it can read accounts, and LinkedIn asks you to apply with a verified company page.",
    },
    watch: ["Check your company's rules on AI tools before connecting any work account.", "Ask IT which account should own each connection, so access doesn't leave when someone does.", "Brand and legal review still apply to every draft."],
  },
  {
    id: "agency", label: "Agency or freelancer", who: "You run accounts for clients.", sample: "two sample client brands",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Metricool's paid plans hold several brands in one account, and Claude reads them all through one connector. Check Metricool's pricing page for the current brand limits.",
      export: "For clients who won't share access: they send a monthly export and you upload it.",
      api: "Only for a large client whose developers already have API access.",
    },
    watch: ["Get each client's written OK before connecting their accounts.", "Keep each client as its own brand so plans and numbers never mix.", "Use Send for review so every post waits for approval before it goes out."],
  },
];

export const getRole = (id: string | null | undefined) => roles.find((r) => r.id === id) ?? roles[1];
