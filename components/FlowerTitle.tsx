import { BrandMark } from "./Logo";

// A heading with Angel's flower in it, like "W*rk" (2026-12-08): the asterisk mark stands in for the first "o".
// The real "o" stays in the text (invisible, holding its width), so search engines and screen readers read "Work".
// A title with no "o" gets the flower in front instead.
export function FlowerTitle({ text }: { text: string }) {
  const i = text.search(/o/i);
  if (i < 0) return <><BrandMark variant="asterisk" className="flower-o text-red mr-[0.18em]" />{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="relative inline-block">
        <span className="opacity-0">{text[i]}</span>
        <span aria-hidden="true" className="absolute inset-0 flex items-end justify-center pb-[0.31em]">
          <BrandMark variant="asterisk" className="h-[0.6em] text-red" />
        </span>
      </span>
      {text.slice(i + 1)}
    </>
  );
}
