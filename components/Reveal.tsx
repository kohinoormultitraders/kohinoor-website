"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Images, cards and blocks fade/slide in as they scroll into view.
const SELECTOR =
  ".media-card, .pcard, .bimg, .card, .founder__card, .map, .frame, .ico, .quote__left, .qform, .community, .findus__row";

export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          requestAnimationFrame(() => el.classList.add("in"));
          // Once shown, drop the helper classes so normal hover effects take over again.
          window.setTimeout(() => {
            el.classList.remove("reveal", "in");
            el.style.transitionDelay = "";
          }, 1200);
        }
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) return; // already on screen
      const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.transitionDelay = `${Math.min(index, 3) * 90}ms`;
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}