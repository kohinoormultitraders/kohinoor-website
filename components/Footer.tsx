import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";
import { IconFacebook, IconInstagram, IconLinkedin, IconTiktok } from "./Icons";
import type { SiteContent } from "@/lib/types";

function Social({ href, children, label }: { href: string; children: ReactNode; label: string }) {
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  ) : (
    <span aria-hidden="true">{children}</span>
  );
}

export function Footer({ site }: { site: SiteContent }) {
  const f = site.footer;
  return (
    <footer className="ftr">
      <div className="ftr__in">
        <div className="ftr__top">
          <div className="ftr__brand">
            <SmartLink href="/" className="ftr__logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.logo} alt={site.name} />
            </SmartLink>
            <p>{f.description}</p>
            <span className="script">{f.tagline}</span>
          </div>

          <div>
            <h4>{f.companyTitle}</h4>
            <ul>
              {f.companyLinks.map((l, i) => (
                <li key={i}>
                  <SmartLink href={l.href}>{l.label}</SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{f.contactTitle}</h4>
            <ul>
              <li>{site.contact.address}</li>
              <li>{site.contact.phones.join(", ")}</li>
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ftr__bottom">
          <span>{f.copyright}</span>
          <span>{f.credit}</span>
          <div className="ftr__social">
            <Social href={f.facebook} label="Facebook">
              <IconFacebook />
            </Social>
            <Social href={f.instagram} label="Instagram">
              <IconInstagram />
            </Social>
            <Social href={f.linkedin} label="LinkedIn">
              <IconLinkedin />
            </Social>
            <Social href={f.tiktok} label="TikTok">
              <IconTiktok />
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}
