"use client";

import { inView } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Only animate on entry. The server-rendered page is fully visible without JS.
export default function PrintMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = document.querySelectorAll<HTMLElement>(
      'main [data-reveal], main [data-scene="cactus"], main [data-scene="contact"]',
    );
    const entrances = Array.from(items).filter((item) =>
      item.hasAttribute("data-scene") || item.matches("img") ||
      item.getBoundingClientRect().top >= window.innerHeight,
    );
    return inView(entrances, (element) => {
      if (!element.matches(":focus-within, :target")) {
        element.classList.add("print-enter");
      }
    });
  }, [pathname]);

  return null;
}