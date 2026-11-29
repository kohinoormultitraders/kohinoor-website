"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { SmartLink } from "./SmartLink";
import type { SiteContent } from "@/lib/types";

export function Header({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // close the mobile menu after navigating, and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="hdr">
      <div className="hdr__in">
        <SmartLink href="/" className="hdr__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt={site.name} />
        </SmartLink>

        <button
          type="button"
          className="hdr__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav"
          className={"hdr__nav" + (open ? " is-open" : "")}
          onClick={() => setOpen(false)}
        >
          {site.nav.map((item, i) => (
            <SmartLink
              key={i}
              href={item.href}
              className={pathname === item.href ? "is-active" : undefined}
            >
              {item.label}
            </SmartLink>
          ))}
          <SmartLink href={site.cta.href} className="btn btn--sm">
            {site.cta.label}
          </SmartLink>
        </nav>
      </div>
    </header>
  );
}
