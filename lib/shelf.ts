import type { Book } from "@/components/Shelf";

// "What shapes how I think" on About: books that open to a favorite quote, then the films on my screen.
// Films came back 2026-12-08 (Angel): quote only, no lesson. A film without a confirmed quote shows none until she picks one.
// `quote` is word-for-word from the work, checked against more than one source; `quoteBy` names the speaker.
// `lesson` is what it taught her, in her voice (personal, not forced to marketing): drafts for her to edit.
// Every `color` (the spine and back) is brand near-black, so the shelf reads as one set. `why` is the fallback when no quote is confirmed.
export const shelf: Book[] = [
  { title: "Atlas Shrugged", author: "Ayn Rand", kind: "book", status: "reading now", reading: true, cover: "/images/books/atlas-shrugged.jpg", color: "#210F10",
    quote: "Who is John Galt?", quoteBy: "the book's first line",
    lesson: "One question, repeated until everyone wants the answer. That's a hook.", why: "" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman", kind: "book", status: "reading now", reading: true, cover: "/images/books/thinking-fast-and-slow.jpg", color: "#210F10",
    quote: "What you see is all there is.", quoteBy: "Kahneman's WYSIATI", why: "" },
  { title: "Contagious", author: "Jonah Berger", kind: "book", status: "finished", cover: "/images/books/contagious.jpg", color: "#210F10",
    quote: "Top of mind, tip of tongue.", quoteBy: "the triggers chapter", why: "" },
  { title: "Teaching to Transgress", author: "bell hooks", kind: "book", cover: "/images/books/teaching-to-transgress.jpg", color: "#210F10",
    quote: "The classroom remains the most radical space of possibility in the academy.",
    lesson: "Learning gave me the freedom to decide who I get to become.", why: "" },
  { title: "As a Man Thinketh", author: "James Allen", kind: "book", cover: "/images/books/as-a-man-thinketh.jpg", color: "#210F10",
    quote: "A man's mind may be likened to a garden…",
    lesson: "Pull the weeds early. What I let grow in my head ends up in my work.", why: "" },
  // On my screen. Posters: Howl's and Interstellar are on file; Digger, Shawshank, and The Odyssey show as type-only posters until their images are added.
  { title: "Howl's Moving Castle", author: "film, 2004", kind: "film", cover: "/images/screen/howls-moving-castle.jpg", color: "#210F10",
    quote: "A heart's a heavy burden.", quoteBy: "Sophie", why: "" },
  { title: "Interstellar", author: "film, 2014", kind: "film", cover: "/images/screen/interstellar.jpg", color: "#210F10",
    quote: "We used to look up at the sky and wonder at our place in the stars.", quoteBy: "Cooper", why: "" },
  { title: "The Shawshank Redemption", author: "film, 1994", kind: "film", color: "#210F10",
    quote: "Get busy living, or get busy dying.", quoteBy: "Andy", why: "" },
  { title: "The Odyssey", author: "film, 2026", kind: "film", color: "#210F10",
    quote: "What if I can't?", quoteBy: "Odysseus", why: "" },
  { title: "Digger", author: "film, 2026", kind: "film", color: "#210F10", why: "" }, // quote pending: Angel's pick
];
