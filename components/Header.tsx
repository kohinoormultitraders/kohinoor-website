"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { SmartLink } from "./SmartLink";
import type { SiteContent } from "@/lib/types";

export function Header({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={"hdr__nav" + (open ? " is-open" : "")} onClick={() => setOpen(false)}>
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
