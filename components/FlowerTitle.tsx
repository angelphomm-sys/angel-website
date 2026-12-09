import { BrandMark } from "./Logo";

// A heading with Angel's flower in it, like "W*rk" (2026-12-08): the asterisk mark stands in for the first "o".
// A title with no "o" gets the flower in front instead. Screen readers hear the plain title.
export function FlowerTitle({ text }: { text: string }) {
  const i = text.search(/o/i);
  const flower = <BrandMark variant="asterisk" className="flower-o text-red" />;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {i < 0 ? <>{flower}<span className="ml-[0.18em]">{text}</span></> : <>{text.slice(0, i)}{flower}{text.slice(i + 1)}</>}
      </span>
    </>
  );
}
