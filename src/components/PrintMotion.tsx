"use client";

import { inView } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

function trackThumbnails() {
  const thumbnails = document.querySelectorAll<HTMLElement>("main [data-thumbnail]");
  if (!thumbnails.length) return;

  const touch = window.matchMedia("(hover: none)");
  let active: HTMLElement | undefined;
  let frame = 0;

  function update() {
    frame = 0;
    // Compare the visible frames, not the oversized images cropped inside them.
    const focalPoint = window.innerHeight * 0.4;
    let nearest: HTMLElement | undefined;
    let distance = Infinity;
    for (const thumbnail of thumbnails) {
      const { top, bottom, height } = thumbnail.getBoundingClientRect();
      if (bottom <= 0 || top >= window.innerHeight) continue;
      const offset = Math.abs(top + height / 2 - focalPoint);
      if (offset < distance) {
        distance = offset;
        nearest = thumbnail;
      }
    }
    if (nearest === active) return;
    active?.removeAttribute("data-in-color");
    nearest?.setAttribute("data-in-color", "");
    active = nearest;
  }

  function schedule() {
    if (touch.matches && !frame) frame = requestAnimationFrame(update);
  }

  schedule();
  touch.addEventListener("change", schedule);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  return () => {
    cancelAnimationFrame(frame);
    touch.removeEventListener("change", schedule);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    active?.removeAttribute("data-in-color");
  };
}

// Only animate on entry. The server-rendered page is fully visible without JS.
export default function PrintMotion() {
  const pathname = usePathname();

  useEffect(trackThumbnails, [pathname]);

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