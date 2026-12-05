// Social command center: the role guide shown on /projects/command-center.
// Facts checked 2026-12-02: Metricool help center (connector works on every Metricool plan, Free = 30 days of
// analytics and 20 scheduled posts a month; Claude Free = one connector at a time), Supermetrics' source list
// (includes Sprout Social and Sprinklr), Meta's App Review docs for the Instagram API, and LinkedIn's
// Community Management API access docs (application review + verified company page).
// Connector list checked against Claude's connector directory on 2026-12-03 (search tools added 2026-12-04). No Hootsuite, Sprout Social,
// Later, or Planable connector was listed; Sprout and Sprinklr data can come through Supermetrics.

export const KIT_URL = "/projects/command-center/kit";
export const LIVE_URL = "https://claude.ai/artifact/8kRrjX8GDyujyWvtUeYJVh";
// Set once the LinkedIn post is live. Until then the page shows a pending note.
export const LINKEDIN_POST_URL = "";

export type RouteId = "connector" | "export" | "api";
export type RoleId = "creator" | "business" | "inhouse" | "agency";

export const routes: Record<RouteId, { name: string; what: string; effort: string }> = {
  connector: { name: "Connect a tool", what: "Claude plugs into a social media tool you use. You sign in once, and it reads your numbers for you.", effort: "About 10 minutes, no code" },
  export: { name: "Upload a file", what: "Download a report from Instagram, LinkedIn, or your social tool, then upload it to Claude.", effort: "A few minutes each time" },
  api: { name: "Build a direct line", what: "A developer connects your own app straight to the platform's data, called an API.", effort: "Needs a developer and platform approval" },
};

export type Role = {
  id: RoleId;
  label: string;
  plural: string;
  who: string;
  sample: string;
  // What teams this size tend to use already, with the evidence noted in RESEARCH.md (command-center project).
  uses: string;
  best: RouteId;
  order: RouteId[];
  notes: Record<RouteId, string>;
  watch: string[];
};

export const roles: Role[] = [
  {
    id: "creator", label: "Creator", plural: "creators", who: "You post for yourself, usually as a team of one.", sample: "a sample fitness creator",
    uses: "Instagram Insights and TikTok Studio show your own numbers for free. A connector puts them in one place.",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Pick a tool from the list below. vidIQ covers YouTube, Instagram, and TikTok. Metricool covers those and more, and has a free plan.",
      export: "Meta Business Suite exports Instagram results as a file, and TikTok's desktop analytics has an export button. Fine for a monthly check, but you repeat it each time.",
      api: "Not worth it for your own accounts. It takes a developer, and Meta reviews the app first.",
    },
    watch: ["Instagram has to be a Creator or Business account.", "Claude's free plan uses one connector at a time.", "With a new account, post steadily for a few weeks before drawing conclusions."],
  },
  {
    id: "business", label: "Small business owner", plural: "small business owners", who: "You run the business and its social accounts, often with a small team.", sample: "a sample coffee shop",
    uses: "Meta Business Suite is free for Instagram and Facebook. Buffer and Later are low-cost schedulers built for small teams.",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Pick the tool that matches where you post, from the list below. Metricool has a free plan. Windsor.ai also reads Google Business Profile reviews.",
      export: "Meta Business Suite is free and exports your Instagram and Facebook results as a file. Works well if you check numbers once a month.",
      api: "Skip it unless you already pay a developer.",
    },
    watch: ["Connect the business's own accounts, not your personal ones.", "Free plans limit how much history you see and how many posts you can schedule.", "Check which platforms a tool's free plan includes before you count on it."],
  },
  {
    id: "inhouse", label: "In-house social team", plural: "in-house teams", who: "You manage social for a company with a marketing team.", sample: "a sample outdoor gear brand's team",
    uses: "Many larger brands run on Sprout Social or Sprinklr. Sprinklr alone serves more than 1,600 enterprises.",
    best: "export", order: ["export", "connector", "api"],
    notes: {
      export: "Download a report from the tool your team already uses and upload it to Claude. No IT setup, and you choose exactly what's shared.",
      connector: "Use what your company already pays for. Supermetrics can pull from Sprout Social and Sprinklr. HubSpot's connector reads social posts in HubSpot. Either one needs approval.",
      api: "Your developers can connect Instagram or LinkedIn directly. Meta reviews the app before it can read accounts, and LinkedIn asks you to apply with a verified company page.",
    },
    watch: ["Check your company's rules on AI tools before connecting any work account.", "Ask IT which account should own each connection, so access doesn't leave when someone does.", "Brand and legal review still apply to every draft."],
  },
  {
    id: "agency", label: "Agency or freelancer", plural: "agencies and freelancers", who: "You manage social accounts for several clients.", sample: "three sample clients",
    uses: "You need one tool that holds many brands, plus client approvals and reports.",
    best: "connector", order: ["connector", "export", "api"],
    notes: {
      connector: "Pick a tool that holds several brands in one account. Metricool's paid plans do, and Supermetrics and Funnel pull many clients' sources together.",
      export: "For clients who won't share access: they send a monthly export and you upload it.",
      api: "Only for a large client whose developers already have API access.",
    },
    watch: ["Get each client's written OK before connecting their accounts.", "Keep each client as its own brand so plans and numbers never mix.", "Use Send for review so every post waits for approval before it goes out."],
  },
];

export type IndustryId = "local" | "store" | "b2b" | "creator";
export const industries: { id: IndustryId; label: string }[] = [
  { id: "local", label: "Local business" },
  { id: "store", label: "Online store" },
  { id: "b2b", label: "B2B or services" },
  { id: "creator", label: "Creator or media" },
];
export const defaultIndustry: Record<RoleId, IndustryId> = { creator: "creator", business: "local", inhouse: "b2b", agency: "local" };

// Each connector's description is from its own listing in Claude's connector directory. No prices: they change.
export type Connector = { name: string; covers: string; fit: string; industries: IndustryId[]; roles?: RoleId[] };
export const connectors: Connector[] = [
  { name: "Metricool", covers: "Numbers and scheduling for Instagram, TikTok, Facebook, LinkedIn, YouTube, Pinterest, Threads, and more.", fit: "Has a free plan. A good first pick for most people.", industries: ["local", "store", "b2b", "creator"] },
  { name: "Windsor.ai for Social Media", covers: "Instagram, Facebook, TikTok, YouTube, LinkedIn, Threads, and Google Business Profile. Can reply to comments and reviews.", fit: "For businesses where Google reviews matter, like restaurants, salons, and shops.", industries: ["local"] },
  { name: "Buffer", covers: "Plans, schedules, and reports on your posts.", fit: "For anyone who already schedules in Buffer.", industries: ["local", "store", "creator"] },
  { name: "Shopify", covers: "Your store's products and orders.", fit: "Pair it with a social tool to see which posts lead to sales.", industries: ["store"] },
  { name: "Ordinal", covers: "LinkedIn posts and their numbers, built for B2B teams.", fit: "For companies that sell to other businesses.", industries: ["b2b"] },
  { name: "Typefully", covers: "Writing and scheduling for X, LinkedIn, Substack, Threads, Bluesky, and Mastodon.", fit: "For founders, consultants, and newsletter writers.", industries: ["b2b", "creator"] },
  { name: "HubSpot", covers: "Social post numbers inside HubSpot, next to your contacts and campaigns.", fit: "For companies that already run on HubSpot.", industries: ["b2b"], roles: ["inhouse"] },
  { name: "vidIQ", covers: "Stats for YouTube, Instagram, and TikTok, plus breakout posts and trending TikTok sounds.", fit: "For video creators, and for backing ideas with what's trending.", industries: ["creator"] },
  { name: "Ahrefs, Semrush, or Ubersuggest", covers: "Monthly searches and keyword difficulty for your topics.", fit: "Backs idea suggestions with what people search for.", industries: ["local", "store", "b2b", "creator"] },
  { name: "Supermetrics", covers: "Ads and social numbers in one place, including data from Sprout Social and Sprinklr.", fit: "For agencies and teams pulling from many tools.", industries: [], roles: ["agency", "inhouse"] },
  { name: "Funnel", covers: "Marketing numbers from many sources at once.", fit: "For larger teams with many channels.", industries: [], roles: ["agency", "inhouse"] },
  { name: "Adspirer", covers: "Ad results across Google, Meta, TikTok, LinkedIn, and more.", fit: "For anyone running paid ads.", industries: ["store"], roles: ["agency", "inhouse"] },
];
export const connectorsFor = (role: RoleId, industry: IndustryId) =>
  connectors.filter((c) => c.industries.includes(industry) || (c.roles ?? []).includes(role));

export const getRole = (id: string | null | undefined) => roles.find((r) => r.id === id) ?? roles[1];
