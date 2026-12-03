import { disciplines, type Discipline, type Lane, type Provenance, type WorkType } from "./site";
import { hasLiveSocial } from "./social";

const disciplineOrder = Object.keys(disciplines) as Discipline[];

// A visual slot. Give it a src, or a placeholder label to render a labelled empty frame until the real image exists.
export type Visual = { src?: string; alt: string; caption?: string; placeholder?: string };

// One row of the measurement plan. For finished work: what was tracked. For concepts: what would be tracked, and the hypothesis.
export type Measure = { metric: string; hypothesis: string; window: string; tool?: string };

// A real image with its real pixel size, so it can be laid out without a crop.
export type Shot = { src: string; alt: string; caption?: string; width: number; height: number };

export type CaseStudy = {
  // Concept studies are unsolicited work. The disclaimer is shown at the top, always.
  concept?: { disclaimer: string };
  // Client-confidential work. Shown at the top in the same place as a concept disclaimer.
  disclosure?: string;
  // One plain sentence on why this kind of work is hard, before the brief starts.
  opener?: string;
  // Optional. The finished page shown inline in a browser-style frame, so the work can be read on this
  // page instead of behind a click out to the tool it was built in. With an embedUrl the frame holds the
  // live page; without one it holds the screenshot at src. The link overrides the default open full size one.
  // Videos play on the screenshot at their spots on the page, so it reads like the live site with no click.
  // An overlay is a transparent cut of the screenshot (a headline, a product shot) that has to stay on top of a video.
  // All video and overlay positions are percents of the screenshot's width and height.
  pageFrame?: {
    title?: string; src: string; alt: string; url: string; width: number; height: number; embedUrl?: string; link?: { label: string; href: string };
    videos?: { src: string; poster: string; left: number; top: number; width: number; height: number }[];
    overlays?: { src: string; left: number; top: number; width: number; height: number }[];
  };
  // Three sentences. Given images turn the part into what I was given: the starting material, shown side by side.
  brief: { title?: string; ask: string; constraint: string; audience: string; given?: Shot[] };
  // Optional. Leave it off when the parts after it already show the work.
  work?: { text: string[]; visuals: Visual[]; beforeAfter?: { before: Visual; after: Visual; note?: string } };
  // Optional. Leave it off when the call is already made inside the analysis.
  decision?: { call: string; why: string; tradeoff: string };
  // Optional. A read of the work itself, folded in from what would otherwise be a separate post.
  // Renders as its own numbered part; body strings are paragraphs, and a [bracketed] one is a pending note.
  // A section with an image renders as a two-column row: the text on the left, the image on the right.
  analysis?: { title: string; intro?: string; sections: { heading: string; body: string[]; image?: Shot }[] };
  // Optional. Leave it off when there are no numbers to report.
  result?: { numbers: string[]; measure?: Measure[]; screenshots?: Visual[]; links?: { label: string; href: string }[] };
  differently: string[];
  role: string;
  tools: string[];
};

export type WorkItem = {
  slug: string; title: string; blurb: string; metric: string; channel: string; lane: Lane; type: WorkType;
  // Search-only overrides for the case page's <title>, Open Graph title, and meta description (140 to 155 characters).
  // The visible h1 and the card blurb keep `title` and `blurb`.
  seoTitle?: string; seoDescription?: string;
  // What /work groups by, and where the piece came from. `type` stays for older readers.
  discipline: Discipline; provenance: Provenance;
  // The one number or artifact line a card leads with. Falls back to `metric` when that already says it.
  // Only real numbers already on the case page. Never an estimate.
  proof?: string;
  // Who the work was for, shown on the card beside the provenance. Hidden when the title already names it.
  brand?: string;
  status?: "live" | "in-production" | "concept"; external?: string; post?: string; page?: string;
  // Filled in for items without a case study. Items with one derive these from the case study instead.
  client?: string; goal?: string; role?: string; tools?: string[]; result?: string;
  // `focus` is the CSS object-position for the card's fixed-ratio crop, so tall artwork shows its best part.
  preview: { video?: string; poster: string; focus?: string }; caseStudy?: CaseStudy;
};

// [brackets] and ___ both mean pending: the real thing has not been gathered yet.
// A bracket names the missing piece, a blank holds a number. Never put an estimate in either one.
// The social card only shows once at least one post has its clip or slides; until then it stays off the site.
const allWork: WorkItem[] = [
  {
    slug: "thai-google-ads",
    discipline: "paid-search",
    provenance: "class-client",
    brand: "Local Thai restaurant",
    // From the receipt on the case page: calls and orders, click rate, average cost per click ($310.10 / 230 clicks).
    proof: "29 calls and orders \u00b7 3.03% click rate \u00b7 $1.35 a click",
    type: "case-study",
    title: "Google Ads for a Local Thai Restaurant",
    seoDescription: "I built a Google Search campaign for a family-owned Thai restaurant in Utah County. From Jan 27 to Mar 3, 2026 it drew 230 clicks and 29 calls and online orders.",
    blurb:
      "I built a Google Search campaign for a family-owned Thai restaurant in Utah County. 29 calls and online orders from 230 clicks.",
    metric: "29 conversions \u00b7 3.03% CTR",
    channel: "Google Search \u00b7 paid",
    lane: "brand",
    client: "A family-owned Thai restaurant in Utah County",
    goal: "Build a Google Search campaign to drive takeout orders and online ordering",
    role: "Strategy, campaign build, keyword research, ad copy, and post-campaign analysis",
    tools: [
      "Google Ads",
      "Looker Studio",
      "Excel",
      "Google Keyword Planner",
    ],
    result:
      "29 calls and online orders from 230 clicks and 7,600 impressions. A class project that the restaurant ran live.",
    preview: { poster: "/images/work/thai-ads-poster.jpg", focus: "50% 100%" },
    // Rendered by components/ThaiGoogleAdsCase.tsx, not by CaseStudyTemplate. Kept minimal on purpose:
    // the page copy lives in that component, and this object only routes and gates the case study.
    caseStudy: {
      opener: "I built a Google Search campaign for a family-owned Thai restaurant in Utah County.",
      brief: {
        ask: "Pick a local business. Build a Google Search campaign. Run it on a real budget.",
        constraint:
          "A small budget and a narrow geographic radius. A live campaign that ran 5 weeks, Jan 27 to Mar 3, 2026.",
        audience:
          "People in the area searching for Thai food, takeout, or the restaurant by name. Lunchtime intent. Mobile-first.",
      },
      work: {
        text: [
          "Ran a single Search campaign focused on takeout and online ordering. One campaign, tight keyword targeting, everything built around one action: get someone to the ordering page.",
          "Targeted what someone in this area would actually type. Thai near me. Thai food near me. The restaurant\u2019s own name.",
          "Wrote over a dozen headlines and pinned the restaurant\u2019s name to the first position so it appeared in every ad. The rest tested four angles: benefit, location, action, and specificity.",
          "Set up sitelinks: one for online takeout ordering, one for the full menu with a direct link to the ordering platform, and one for the contact page.",
        ],
        visuals: [],
      },
      decision: {
        call: "Specificity over warmth. Lunch over dinner. Action over atmosphere.",
        why: "Takeout is a convenience purchase. The people searching at noon want speed, not ambiance. Every element of the campaign was built to match that intent.",
        tradeoff:
          "Narrowing the message to lunch and takeout meant leaving dinner intent on the table.",
      },
      result: {
        numbers: [
          "29 calls and online orders from 230 clicks, Jan 27 to Mar 3, 2026.",
          "7,600 impressions at a 3.03% click rate.",
          "$310.10 spent, an average of $1.35 a click. The budget was $250, raised with the owner\u2019s OK.",
        ],
      },
      differently: [
        "Expand negative keywords to block recipe, job, and delivery app queries.",
        "Schedule ads around lunch hours when intent peaks.",
        "Test a separate dinner ad group.",
      ],
      role: "Strategy, campaign build, keyword research, ad copy, and post-campaign analysis. A solo class project that the restaurant ran live.",
      tools: [
        "Google Ads",
        "Looker Studio",
        "Excel",
        "Google Keyword Planner",
      ],
    },
  },
  {
    slug: "embracing-our-story",
    discipline: "events",
    provenance: "concept",
    brand: "Pi Mai Lao",
    proof: "nine pieces, print and social",
    type: "case-study",
    title: "Embracing Our Story",
    seoTitle: "Lao New Year Campaign: Embracing Our Story",
    seoDescription: "A concept campaign I built for Pi Mai Lao, the Lao New Year: a brand identity, print, and social for one free community day, each piece ending in one ask.",
    blurb:
      "A campaign that brands Pi Mai Lao, the Lao New Year, as one free community celebration a whole city plans its weekend around.",
    metric: "concept · print and social",
    channel: "Event · print & social",
    lane: "nonprofit",
    status: "concept",
    preview: { poster: "/images/work/embracing-frame.jpg", focus: "50% 50%" },
    // The case study itself is the bespoke page in components/EmbracingOurStoryCase.tsx.
    // What stays here is only what the cards and the router need.
    caseStudy: {
      concept: {
        disclaimer:
          "A self-initiated concept. The event, the venue, and the organizer are invented. No brand hired me for this. I built it to show event marketing end to end.",
      },
      brief: {
        ask: "Take Pi Mai Lao public. Brand one free community celebration so it reads like a real event, not a flyer taped to a door.",
        constraint: "One audience, one action, and a system that works on a phone first and still prints as a poster. Self-directed, with no client.",
        audience: "The Lao and Southeast Asian community first, then curious locals who love food and something to do.",
      },
      differently: [
        "Test the ask with a real landing page and sign-up.",
        "Shoot original photos, so the faces belong to this event.",
        "Set Lao beside English on the key pieces.",
      ],
      role: "Concept campaign, self-initiated. Strategy, brand identity, social, and event marketing.",
      tools: ["Adobe Express", "Canva", "Photoshop"],
    },
  },
  {
    slug: "jj-coffee-email",
    discipline: "email",
    provenance: "spec",
    brand: "JJ Coffee Co",
    proof: "3 emails, 5 versions, coded by hand",
    type: "email",
    title: "Slow Mornings",
    seoTitle: "JJ Coffee Email Campaign: Slow Mornings",
    seoDescription: "A fall email campaign I wrote and built for JJ Coffee Co as spec work. It sells a slow morning, not a syrup, across three emails and five versions.",
    blurb:
      "A three-email fall campaign for JJ Coffee Co that sells a slow morning, not a syrup.",
    metric: "spec · 3 emails, 5 versions",
    channel: "Email · lifecycle",
    lane: "brand",
    status: "concept",
    preview: { poster: "/images/work/jj-coffee-spread.jpg", focus: "50% 0%" },
    // The case study itself is the bespoke page in components/JJCoffeeEmailCase.tsx.
    // What stays here is only what the cards and the router need.
    caseStudy: {
      concept: {
        disclaimer:
          "Spec work. JJ Coffee Co didn't hire me. Photography: JJ Coffee Co product shots and credited stock from Unsplash and Pexels, used in a spec mockup. Their products and reviews are real. The offer, the code, the poll, and the design are mine; JJ runs no promo codes today, so SAVOR is a proposal, framed as a gift.",
      },
      brief: {
        ask: "Write the fall campaign the JJ Coffee Co signup promises: first access, a reason to open the next email, and a reason to visit a shop.",
        constraint: "JJ's sells syrup, but nobody wants syrup. And not everyone on a Utah list drinks coffee.",
        audience: "20s and 30s in Utah County and Salt Lake with full days. Their treat is a good drink, coffee or not.",
      },
      differently: [
        "Shoot original fall photos instead of using JJ's product shots.",
        "Let JJ's bar sales data choose the four drinks.",
        "Put the poll in the welcome email, so it runs on day one.",
        "Price the Fall Set, the shipping on us, and the pumps on us with JJ's.",
      ],
      role: "Spec campaign, self-initiated. Strategy, copy, art direction, email design, and HTML build.",
      tools: ["HTML and CSS email", "Klaviyo"],
    },
  },
  {
    slug: "ghia-email",
    discipline: "email",
    provenance: "spec",
    brand: "Ghia",
    proof: "3 emails, coded by hand",
    type: "email",
    title: "Dry-ish January",
    seoTitle: "Ghia Email Campaign: Dry-ish January",
    seoDescription: "A three-email Dry January series I wrote and built for Ghia as spec work. It never asks anyone to quit. It adds a ritual and shows up mid-month.",
    blurb:
      "A three-email January series for Ghia that never asks anyone to quit. It adds a 6 o\u2019clock ritual instead.",
    metric: "spec \u00b7 3 emails",
    channel: "Email \u00b7 campaign",
    lane: "brand",
    status: "concept",
    preview: { poster: "/images/work/ghia-email-poster.jpg", focus: "50% 0%" },
    // The case study itself is the bespoke page in components/GhiaEmailCase.tsx.
    // What stays here is only what the cards and the router need.
    caseStudy: {
      concept: {
        disclaimer:
          "Spec work. Ghia didn't hire me for this, and the emails were never sent. The products, recipe, and colors come from drinkghia.com. Every photo is my own, never Ghia's.",
      },
      brief: {
        ask: "Write a January series for Ghia that keeps people pouring all month and ends in a Subscribe & Save start.",
        constraint: "Most Ghia buyers still drink, so no email can ask anyone to quit. No prices, no health claims.",
        audience: "People on Ghia's list who try Dry January, all in, a few nights a week, or just curious.",
      },
      differently: ["[Differently, pending: one thing you would change on the series now]"],
      role: "Spec email campaign, self-initiated. Strategy, copy, art direction, email design, and HTML build.",
      tools: ["HTML and CSS email", "Klaviyo"],
    },
  },
  {
    slug: "social-reels",
    discipline: "content",
    provenance: "client",
    proof: "the posts, on the phone",
    type: "content",
    title: "Social posts",
    blurb: "Short videos I shot, cut, and posted for Hope Scholars, UVU Athletics, and Prime Collectives.",
    metric: "posts: ___",
    channel: "Instagram · TikTok",
    lane: "nonprofit",
    client: "Hope Scholars, UVU Athletics, Prime Collectives",
    page: "/work/social",
    preview: { poster: "/images/work/social-poster.jpg", focus: "50% 50%" },
  },
  {
    slug: "command-center",
    discipline: "tools",
    provenance: "concept",
    type: "content",
    title: "Social command center",
    blurb: "A social media planner built in Claude from what 143 commenters asked for. Try it for your role, then build your own with the free kit.",
    metric: "comments read: 143",
    proof: "a working demo for four roles",
    channel: "Claude · Metricool",
    lane: "brand",
    client: "Self-initiated",
    goal: "Give people who asked how to build one a working answer they can copy.",
    role: "Research, design, build, and writing",
    tools: ["Claude", "Metricool", "vidIQ"],
    result: "[Result, pending: feedback from the LinkedIn launch]",
    page: "/projects/command-center",
    preview: { poster: "/images/work/command-center-poster.jpg", focus: "0% 0%" },
  },
  {
    slug: "kents-camera-castle-landing-page",
    discipline: "landing-page",
    provenance: "class",
    brand: "Kent's Camera Castle",
    proof: "goal: 5 orders a day",
    type: "case-study",
    title: "Kent's Camera Castle",
    seoTitle: "Kent's Camera Castle Landing Page",
    blurb: "I built Kent's Camera Castle a landing page with one job: turn a click on the store's winter ad into a HERO12 Black order. The goal: 5 orders a day.",
    metric: "goal: 5 orders a day",
    channel: "Landing page · Canva",
    lane: "brand",
    client: "Kent's Camera Castle, a class assignment for Digital Marketing 3660",
    preview: { poster: "/images/work/kents-laptop.jpg", focus: "50% 50%" },
    caseStudy: {
      brief: {
        title: "The brief",
        ask: "Rebuild a landing page that wasn't selling.",
        constraint: "The HERO12 Black, $369.99. Built in Canva.",
        audience: "Skiers and snowboarders coming from a winter ad.",
        given: [
          {
            src: "/images/work/landing-page/before.jpg",
            alt: "The store's existing GoPro Hero 4 landing page",
            caption: "The old page, still selling the Hero 4.",
            width: 874,
            height: 1196,
          },
          {
            src: "/images/work/landing-page/display-ad.jpg",
            alt: "The display ad that sends people to the page",
            caption: "The ad it had to match.",
            width: 1200,
            height: 1200,
          },
        ],
      },
      pageFrame: {
        title: "What I made",
        src: "/images/work/landing-page/mockup-full.jpg",
        alt: "The HERO12 Black landing page for Kent's Camera Castle, with its videos playing",
        url: "canva.com · the live page",
        width: 1440,
        height: 3462,
        link: { label: "open in Canva", href: "https://canva.link/kccgoproangelphomm" },
        // Measured on the 1440 x 3462 screenshot. Each video is cropped to Canva's framing, so it only needs object-fit: cover.
        // The second one is the turning camera-and-grip shot beside the three feature columns.
        videos: [
          { src: "/video/kents-camera-castle/hero.mp4", poster: "/video/kents-camera-castle/hero-poster.jpg", left: 57.2917, top: 0, width: 42.7083, height: 21.7215 },
          { src: "/video/kents-camera-castle/product.mp4", poster: "/video/kents-camera-castle/product-poster.jpg", left: 72.8604, top: 24.576, width: 27.1396, height: 11.7164 },
        ],
        // The camera shot overlaps the hero video's left edge, so it is laid back over the video.
        overlays: [
          { src: "/video/kents-camera-castle/camera-overlay.png", left: 57.2917, top: 4.1306, width: 5.625, height: 6.4125 },
        ],
      },
      analysis: {
        title: "Why it works",
        sections: [
          {
            heading: "One button",
            body: [
              "No menu, no extra links. Just Buy Now.",
            ],
            image: { src: "/images/work/landing-page/sec-hero.jpg", alt: "The split hero: a black panel with the headline, price, and Buy Now button beside the snowboarder photo", width: 1440, height: 752 },
          },
          {
            heading: "Benefit first",
            body: [
              "Each card says what the camera does for you, then the spec.",
            ],
            image: { src: "/images/work/landing-page/sec-performance.jpg", alt: "The \u201cBuilt for the mountain\u201d three-card feature grid with the Product Specs line underneath", width: 1440, height: 704 },
          },
          {
            heading: "Proof",
            body: [
              "200+ five-star Google reviews, three named quotes, and the Authorized GoPro\u00ae Reseller mark.",
            ],
            image: { src: "/images/work/landing-page/sec-reviews.jpg", alt: "The 5-star review section beside the In stock and Authorized GoPro Reseller card with its Buy Now button", width: 1440, height: 524 },
          },
        ],
      },
      differently: ["[Differently, pending: one thing you would change on the page now]"],
      role: "Class project, solo. Strategy, layout, copy, and the write-up.",
      tools: ["Canva", "Google Analytics 4"],
    },
  },
  {
    slug: "hope-scholars-brochure",
    discipline: "print",
    provenance: "client",
    brand: "Hope Scholars",
    // From the brochure itself: four pages, built in three formats from one system.
    // The case page is components/HopeScholarsBrochureCase.tsx (short on purpose); the caseStudy fields below feed the card and SEO.
    proof: "4 pages · bi-fold, tri-fold, and booklet",
    type: "case-study",
    title: "First in Their Family. Not the Last.",
    seoTitle: "Hope Scholars Donor Brochure",
    seoDescription: "A four-page donor brochure I wrote and designed for Hope Scholars at UVU. It makes the case for first-gen business students and ends with one ask.",
    blurb:
      "A four-page donor brochure for Hope Scholars that makes the case for first-generation business students and ends with one ask: sponsor a scholar.",
    metric: "4 pages · print",
    channel: "Print · donor brochure",
    lane: "nonprofit",
    preview: { poster: "/images/work/hope-scholars-brochure.jpg", focus: "50% 50%" },
    caseStudy: {
      disclosure:
        "Made for the Hope Scholars program at UVU’s Woodbury School of Business, for its Legacy Council donor outreach.",
      opener: "A donor brochure that tells the story, shows the proof, and makes one clear ask in four pages.",
      brief: {
        ask: "Give the Legacy Council one piece to hand foundations and donors: why first-gen students leave, what the program does about it, and how to help.",
        constraint: "A four-page bi-fold, 8.5 x 11 folded, built to UVU and Woodbury School of Business brand standards.",
        audience: "Foundations, local businesses, and Legacy Council members deciding whether to sponsor a scholar.",
      },
      work: {
        text: [
          "Gave each page one job: the hook, the need, the proof, and the ask.",
          "Led with the gap. Nationally, 1 in 3 first-gen students finish a bachelor’s degree. Hope Scholars kept 50 of 51 scholars enrolled in 2025-26.",
          "Wrote short first-person quotes from student stories and split them into current scholars and alumni, so donors see where students are and where they go.",
          "Made giving simple: three tiers tied to one clear unit, $3,000 for one student for a year, plus a QR code and check instructions.",
        ],
        visuals: [],
      },
      decision: {
        call: "One message, three formats.",
        why: "A board meeting, an event table, and a foundation proposal are different moments. I built one system as this bi-fold for Legacy Council meetings, a tri-fold to hand out at events, and an 8-page booklet for foundations.",
        tradeoff: "Three formats meant three layouts to keep in sync every time a number changed.",
      },
      analysis: {
        title: "The brochure",
        sections: [
          {
            heading: "Outside",
            body: [
              "The cover makes the promise in six words. The back page closes the ask: the goal of 150 students by 2028, three giving tiers, and two ways to give.",
            ],
            image: { src: "/images/case/hope-scholars-brochure/outside.jpg", alt: "The brochure's outside spread: the back page with giving tiers and a QR code beside the cover photo of Hope Scholars on a snowy hike", width: 2000, height: 1294 },
          },
          {
            heading: "Inside",
            body: [
              "The left page names the problem and the program. The right page proves it works: 98% retention, growth from 24 to 51 scholars, and 19 graduates in grad school or salaried careers.",
            ],
            image: { src: "/images/case/hope-scholars-brochure/inside.jpg", alt: "The brochure's inside spread: the program and student stories on the left, retention and growth charts on the right", width: 2000, height: 1294 },
          },
        ],
      },
      differently: [],
      role: "Messaging, copy, layout, and print files, made at the request of the program’s assistant dean.",
      tools: ["Claude", "HTML and CSS"],
    },
  },
  {
    slug: "hope-scholars-cards",
    // The case page is components/HopeScholarsCardsCase.tsx (short, like the brochure); the caseStudy fields below feed the card and SEO.
    discipline: "print",
    provenance: "client",
    brand: "Hope Scholars",
    proof: "one card system for the website and print",
    type: "case-study",
    title: "Alumni Testimonial Cards",
    seoTitle: "Hope Scholars Alumni Testimonial Cards",
    seoDescription: "A testimonial card system I built for Hope Scholars at UVU: one photo, one pull quote, and each alum's story in their own words, for the web and print.",
    blurb:
      "A testimonial card system for Hope Scholars: one photo, one pull quote, and each alum’s story in their own words, for the program website and a printed book.",
    metric: "card system · web and print",
    channel: "Print · testimonials",
    lane: "nonprofit",
    preview: { poster: "/images/work/hope-scholars-cards.jpg", focus: "50% 50%" },
    caseStudy: {
      disclosure:
        "Made for the Hope Scholars program at UVU’s Woodbury School of Business. Shown with two of the alumni cards.",
      opener: "Alumni stories, turned into cards a student or a donor can read in under a minute.",
      brief: {
        ask: "Turn alumni stories into testimonials the program can use on its website and in a printed book.",
        constraint: "One card per student, built in Adobe Express to UVU brand guidelines.",
        audience: "Prospective students and donors who want to see where Hope Scholars go after UVU.",
      },
      work: {
        text: [
          "Collected each story with the same four prompts: a hard moment, how Hope Scholars helped, where they are now, and a message to donors.",
          "Edited each story into one card: name, major, class year, current role, a pull quote, and the story in first person.",
          "Moved the design from Canva to Adobe Express to use UVU’s official typography.",
          "Kept each card separate, so the web team can place one student at a time.",
          "Reviewed each card with the program’s assistant dean before it went out.",
        ],
        visuals: [],
      },
      analysis: {
        title: "The cards",
        sections: [
          {
            heading: "Tahj",
            body: [
              "The pull quote names what kept him going, then the story fills in the year: full-time work, 20 credits a semester, and a new baby.",
            ],
            image: { src: "/images/case/hope-scholars-cards/tahj.jpg", alt: "Testimonial card for Tahj Daly, Business and Analysis, Class of 2025, with a family photo and his story", width: 1600, height: 1083 },
          },
          {
            heading: "José",
            body: [
              "The pull quote leads with the turning point. The story ends where he is now, creating guest experiences at Grand America Hotels & Resorts.",
            ],
            image: { src: "/images/case/hope-scholars-cards/jose.jpg", alt: "Testimonial card for Jose Sorcia, Business and Analysis, Class of 2026, with his portrait and story", width: 1600, height: 1083 },
          },
        ],
      },
      differently: [],
      role: "Story collection, editing, and card design.",
      tools: ["Adobe Express", "Canva"],
    },
  },
  {
    slug: "linkedin-banner-workshop",
    // The case page is components/LinkedInWorkshopCase.tsx (short, like the brochure); the caseStudy fields below feed the card and SEO.
    discipline: "presentations",
    provenance: "client",
    brand: "Hope Scholars",
    proof: "9 slides · one 10-minute workshop",
    type: "case-study",
    title: "Design Your LinkedIn Banner",
    seoTitle: "LinkedIn Banner Workshop for Hope Scholars",
    seoDescription: "A 10-minute workshop deck I built for a student to present at a Hope Scholars monthly meeting: how first-gen students can design a LinkedIn banner.",
    blurb:
      "A 10-minute workshop deck I built for a fellow student to present at a Hope Scholars monthly meeting: how to design a LinkedIn banner.",
    metric: "9 slides · workshop",
    channel: "Presentation · workshop",
    lane: "nonprofit",
    preview: { poster: "/images/work/linkedin-banner-workshop.jpg", focus: "50% 50%" },
    caseStudy: {
      disclosure:
        "Made for a Hope Scholars monthly workshop at UVU’s Woodbury School of Business. Presented by a student, Javi Molina.",
      opener: "A short workshop that helps first-gen students make a profile that introduces them before they have a network.",
      brief: {
        ask: "Build a workshop a fellow student could present at a monthly Hope Scholars meeting: how to design a LinkedIn banner.",
        constraint: "A 9-slide Canva deck for a 10-minute talk, presented by a student, not by me.",
        audience: "First-generation business students, many setting up LinkedIn for the first time.",
      },
      work: {
        text: [
          "Opened with why it matters: recruiters skim fast, and a profile introduces you before you have connections.",
          "Showed where things go: photo on the left, text on the right, at 1584 x 396 pixels.",
          "Put try this and avoid this side by side, each with a banner that shows it.",
          "Gave examples by major, so accounting, business, marketing, and event management students each see a fit.",
          "Closed with three steps students can do that day, then questions.",
        ],
        visuals: [],
      },
      decision: {
        call: "Good examples, not rules.",
        why: "Different majors need different banners. The deck shows what works by field and leaves the final call to the student.",
        tradeoff: "It asks more of students than one template to copy would.",
      },
      analysis: {
        title: "The slides",
        sections: [
          {
            heading: "Why it matters",
            body: ["A default banner next to a designed one makes the case before the presenter says a word."],
            image: { src: "/images/case/linkedin-banner-workshop/02-why.jpg", alt: "Slide: Your Story Starts At The Top, comparing a default LinkedIn banner with a designed one", width: 1456, height: 819 },
          },
          {
            heading: "Where things go",
            body: ["One diagram covers the two spots that matter and the size to design at."],
            image: { src: "/images/case/linkedin-banner-workshop/03-where.jpg", alt: "Slide: Your banner has two key spots, photo on the left and text on the right", width: 1456, height: 819 },
          },
          {
            heading: "Try this, avoid this",
            body: ["Three rules on each side, each backed by a banner that shows it."],
            image: { src: "/images/case/linkedin-banner-workshop/04-try-avoid.jpg", alt: "Slide: Try this and avoid this, with a clean banner beside a busy one", width: 1456, height: 819 },
          },
          {
            heading: "Examples by major",
            body: ["Banners for different fields, with what makes each one work."],
            image: { src: "/images/case/linkedin-banner-workshop/05-examples.jpg", alt: "Slide: Good examples, not rules, with sample banners for accounting and business and analysis", width: 1456, height: 819 },
          },
          {
            heading: "Make yours",
            body: ["Three steps students can finish that night: their colors, a free template, and their name with one line."],
            image: { src: "/images/case/linkedin-banner-workshop/09-make-yours.jpg", alt: "Slide: Make Yours, three steps to create a LinkedIn banner", width: 1456, height: 819 },
          },
        ],
      },
      differently: [],
      role: "Workshop content and slide design, for a student presenter.",
      tools: ["Canva"],
    },
  },
  {
    slug: "hope-scholars",
    // All Hope Scholars pieces on one page (components/HopeScholarsCase.tsx): brochure, alumni cards, LinkedIn workshop.
    // The caseStudy fields below feed the card and SEO; the page itself is short on purpose.
    discipline: "program",
    provenance: "client",
    brand: "Hope Scholars at UVU",
    proof: "donor brochure · alumni cards · workshop",
    type: "case-study",
    title: "Marketing for Hope Scholars",
    seoTitle: "Hope Scholars Marketing: Brochure, Alumni Cards, Workshop",
    seoDescription: "Marketing I made for Hope Scholars at UVU, a scholarship program for first-gen business students: a donor brochure, alumni testimonial cards, and a workshop.",
    blurb:
      "A donor brochure, alumni testimonial cards, and a LinkedIn workshop for Hope Scholars, a scholarship program for first-generation business students at UVU.",
    metric: "3 pieces · one program",
    channel: "Scholarship program · print, stories, workshop",
    lane: "nonprofit",
    preview: { poster: "/images/work/hope-scholars-brochure.jpg", focus: "50% 50%" },
    caseStudy: {
      disclosure: "Made as the marketing and operations intern for the Hope Scholars program at UVU’s Woodbury School of Business.",
      opener: "Pieces that help the program raise money, tell its students’ stories, and support its scholars.",
      brief: {
        ask: "Help the program raise money, tell its students’ stories, and support current scholars.",
        constraint: "Built to UVU and Woodbury School of Business brand standards.",
        audience: "Donors and foundations, future students, and current scholars.",
      },
      work: { text: [], visuals: [] },
      differently: [],
      role: "Messaging, copy, design, and story collection.",
      tools: ["Adobe Express", "Canva", "Claude"],
    },
  },
  {
    slug: "other-side-foods",
    // Semester client project: the full digital marketing plan. The case page is components/OtherSideFoodsCase.tsx
    // (three parts, each an on-page slideshow, no PDF download); these fields feed the card and SEO.
    discipline: "strategy",
    provenance: "class-client",
    brand: "The Other Side Foods",
    proof: "situation analysis · SEO and ads · email and social",
    type: "case-study",
    title: "A Digital Marketing Plan for The Other Side Foods",
    seoTitle: "The Other Side Foods Digital Marketing Plan",
    seoDescription: "A semester digital marketing plan for The Other Side Foods, a Utah fruit snack brand that funds a village: research, SEO and ads, and email and social.",
    blurb:
      "A semester digital marketing plan for The Other Side Foods, a fruit snack brand that funds a village: research, SEO and ads, and email and social.",
    metric: "3 parts · one plan",
    channel: "Strategy · digital marketing plan",
    lane: "brand",
    preview: { poster: "/images/work/other-side-foods.jpg", focus: "50% 50%" },
    caseStudy: {
      disclosure: "Semester client project for a UVU digital marketing class, fall 2026.",
      opener: "The product and the mission are ready. Now people need to find them.",
      brief: {
        ask: "Build a digital marketing plan: analyze the brand, plan search and ads, and create email and social campaigns.",
        constraint: "One semester, delivered in three sections.",
        audience: "The Other Side Foods and its buyers: parents, mission-minded locals, and food makers.",
      },
      work: { text: [], visuals: [] },
      differently: [],
      role: "Research, strategy, copy, and design, solo.",
      tools: ["Ahrefs", "Canva", "Mailchimp", "PowerPoint"],
    },
  },

];
// The Ghia spec emails (Dry-ish January) wait on Angel's photos (the slots are listed in .harness/reports/ghia-dryish-images.md).
// Until this is true, the ghia-email card, its case page, and its sitemap entry exist in development only;
// a production build leaves them out and /case/ghia-email answers 404. Flip it once every slot is filled.
export const ghiaImagesReady = false;
const showUnfinished = process.env.NODE_ENV !== "production";

// Taken off the site at Angel's request: jj-coffee-email (2026-10-13), ghia-email (2026-11-30). The entries and
// components stay in the code; both /case URLs redirect to /work (next.config.ts). The Ghia email HTML files were deleted.
// The three Hope Scholars pages merged into one (hope-scholars) on 2026-11-30; their old URLs redirect there.
const removed = new Set(["jj-coffee-email", "ghia-email", "hope-scholars-brochure", "hope-scholars-cards", "linkedin-banner-workshop"]);

export const work: WorkItem[] = allWork.filter(
  (w) => !removed.has(w.slug) && (w.slug !== "social-reels" || hasLiveSocial) && (w.slug !== "ghia-email" || ghiaImagesReady || showUnfinished),
);

export const workByLane = (lane: Lane) => work.filter((w) => w.lane === lane);
export const getWork = (slug: string) => work.find((w) => w.slug === slug);
export const caseStudies = work.filter((w) => w.caseStudy);
export const proofFor = (w: WorkItem) => w.proof ?? w.metric;
// Work in `disciplines` order, stable within a discipline.
export const byDiscipline = (items: WorkItem[] = work) =>
  [...items].sort((a, b) => disciplineOrder.indexOf(a.discipline) - disciplineOrder.indexOf(b.discipline));
export const linkFor = (w: WorkItem) => (w.caseStudy ? `/case/${w.slug}` : w.page ?? w.post ?? w.external);
