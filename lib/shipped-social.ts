// Real social posts from accounts Angel has worked on. Shyft posts (Marketing Intern, March to August 2025) sit in the
// same phone as the spec posts and swipe slide by slide; images were saved from the published posts (public/images/shyft/).
// Video and other-account posts sit in the same phone through each platform's official embed player (iframe).
// Numbers in `why` were read from public data on 2026-11-29 (vidIQ public reel stats; Angel's own insights for Prime Collectives).

import type { SpecBrand } from "./social-spec";

// A slide is an image, or a platform's official player (iframe) for video posts. `src` stays the poster/key either way.
// `crop` trims an embed's own header/footer (px) so only the media shows inside the phone.
export type ShippedSlide = { src: string; alt: string; iframe?: string; crop?: { top: number; bottom: number } };
export type ShippedPost = {
  slug: string;
  account: SpecBrand; // label above the title and the phone's avatar, e.g. "Shyft" or "Rock Born Studio"
  handle: string;
  title: string;      // the post's own headline or first caption line
  format: string;     // "carousel, 5 slides" / "single image"
  date: string;       // as published, e.g. "Mar 7, 2025"
  why: string;        // what the post was for, in Angel's voice
  href: string;       // the live post
  ratio?: string;     // slide aspect, default "4 / 5"
  hideHead?: boolean; // hide the phone's own profile row when the embed shows its own (TikTok's player)
  slides: ShippedSlide[]; // a post with no slides yet (files pending) stays off the page
  platform: "Instagram" | "TikTok" | "LinkedIn"; // for the "See it on" link
};

const img = (name: string) => `/images/shyft/${name}.jpg`;

export const shippedIntro = "Posts from accounts I've worked on: Shyft, a B2B supply chain company where I was the marketing intern; my photography business; and my own TikTok.";

const allShippedPosts: ShippedPost[] = [
  {
    slug: "shyft-audit",
    account: "Shyft",
    handle: "shyft._",
    title: "Is your supply chain working for you?",
    format: "carousel, 5 slides",
    date: "Mar 7, 2025",
    why: "A service explainer: Shyft's supply chain audit in four steps.",
    href: "https://www.instagram.com/p/DG6SeYPSYG5/",
    platform: "Instagram",
    slides: [
      { src: img("supply-1"), alt: "Cover slide: How we find the profit, the supply chain audit process" },
      { src: img("supply-2"), alt: "Diagnose: we create a supply chain strategy that aligns with your goals and optimizes your operations" },
      { src: img("supply-3"), alt: "Prescribe: we assess your current practices and create a customized plan to meet your brand's needs" },
      { src: img("supply-4"), alt: "Treat: our real time dashboards keep you informed, ensuring data driven decisions and supply chain improvements" },
      { src: img("supply-5"), alt: "Maintain and optimize: we monitor your supply chain for efficiency and cost savings" },
    ],
  },
  {
    slug: "shyft-severance",
    account: "Shyft",
    handle: "shyft._",
    title: "Please, try to enjoy these equally.",
    format: "carousel, 5 slides",
    date: "Mar 14, 2025",
    why: "A pop-culture post: the Severance \"outie\" joke, turned into supply chain wants.",
    href: "https://www.instagram.com/p/DHMKKbZvTfJ/",
    platform: "Instagram",
    slides: [
      { src: img("severance-1"), alt: "A still from Severance with the text: Your outie wants lower COGS" },
      { src: img("severance-2"), alt: "A still from Severance with the text: Your outie wants reliable sourcing partners" },
      { src: img("severance-3"), alt: "A still from Severance with the text: Your outie wants an optimized supply chain" },
      { src: img("severance-4"), alt: "A still from Severance with the text: Your outie wants good packaging" },
      { src: img("severance-5"), alt: "A still from Severance with the text: Your outie wants you to contact Shyft Global to help your business run smoother" },
    ],
  },
  {
    slug: "shyft-market-roundup",
    account: "Shyft",
    handle: "Shyft",
    title: "Friday Market Roundup",
    format: "LinkedIn video",
    date: "Mar 14, 2025",
    why: "A recurring video series I produced, where Shyft's VP of Revenue breaks down supply chain and tariff news. 21 reactions and 7 comments.",
    href: "https://www.linkedin.com/posts/angelphomm_activity-7306452361034485760-8fmL",
    platform: "LinkedIn",
    ratio: "9 / 16",
    slides: [{ src: "linkedin-7306353817606926338", alt: "LinkedIn post: Shyft's Friday Market Roundup video", iframe: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7306353817606926338?compact=1" }],
  },
  {
    slug: "rockborn-girlfriend-day",
    account: "Rock Born Studio",
    handle: "rockbornstudio",
    title: "No fine china is safe from international GF day",
    format: "Instagram reel",
    date: "Aug 1, 2024",
    why: "I ran social media and content editing for this handmade jewelry brand. This National Girlfriend Day reel is the account's most-viewed, at 31.1K plays.",
    href: "https://www.instagram.com/reel/C-JEkYzuqqm/",
    platform: "Instagram",
    ratio: "9 / 16",
    // Hidden: Instagram refuses to embed this reel (the account has embedding off). Needs a video file or embedding turned on.
    slides: [],
  },
  {
    slug: "primecollectives-san-diego-proposal",
    account: "Prime Collectives",
    handle: "primecollectives",
    title: "A proposal in San Diego",
    format: "Instagram carousel, 3 photos",
    date: "Jul 22, 2026",
    why: "My photography business's top post: a beach proposal session. 3,642 views and 199 likes.",
    href: "https://www.instagram.com/p/DbGp2V8iRSy/",
    platform: "Instagram",
    ratio: "4 / 5",
    slides: [{ src: "instagram-DbGp2V8iRSy", alt: "Instagram carousel: a beach proposal session in San Diego", iframe: "https://www.instagram.com/p/DbGp2V8iRSy/embed/", crop: { top: 60, bottom: 260 } }],
  },
  {
    slug: "tiktok-crochet-hooded-scarf",
    account: "Angel Phommachan",
    handle: "angelphommachan",
    title: "crotchet hooded scraf 🧣",
    format: "TikTok video",
    date: "Dec 9, 2024",
    why: "A short tutorial for a crochet hooded scarf on my own account. 237.8K views, 2.2K likes, and 1.3K saves.",
    href: "https://www.tiktok.com/@angelphommachan/video/7446317444211281194",
    hideHead: true,
    ratio: "9 / 16",
    platform: "TikTok",
    slides: [{ src: "tiktok-7446317444211281194", alt: "TikTok video: a crochet hooded scarf tutorial", iframe: "https://www.tiktok.com/player/v1/7446317444211281194?controls=1&progress_bar=1&play_button=1&volume_control=1&fullscreen_button=0&timestamp=0&loop=1&music_info=0&description=0&rel=0&native_context_menu=1&closed_caption=1" }],
  },
];

export const shippedPosts = allShippedPosts.filter((p) => p.slides.length > 0);
