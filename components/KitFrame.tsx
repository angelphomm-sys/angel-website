"use client";
import { useEffect, useRef, useState } from "react";

// Frames the static kit page (public/command-center/kit.html) so its own styles stay separate from the site's.
// The kit posts its height so the frame fits with no inner scrollbar, and asks the page to scroll for in-page links.
export function KitFrame() {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(2400);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { ccKitHeight?: number; ccKitScroll?: number };
      if (typeof d?.ccKitHeight === "number") setHeight(Math.ceil(d.ccKitHeight));
      if (typeof d?.ccKitScroll === "number" && ref.current) {
        const top = ref.current.getBoundingClientRect().top + window.scrollY + d.ccKitScroll;
        window.scrollTo({ top: top - 16, behavior: "smooth" });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return (
    <iframe ref={ref} src="/command-center/kit.html" title="Build your own social media command center: the free kit"
      className="block w-full border-0" style={{ height }} allow="clipboard-write" />
  );
}
