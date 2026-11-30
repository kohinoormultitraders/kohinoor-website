import { SmartLink } from "./SmartLink";
import { IconArrow, IconMail, IconPhone, IconPin } from "./Icons";
import { QuoteForm } from "./QuoteForm";
import { Bold, paragraphs } from "./Text";
import { mapSrc } from "@/lib/content";
import { telHref } from "@/lib/util";
import { Fragment } from "react";
import { Marquee } from "./Marquee";

import type {
  AboutContent,
  HomeContent,
  ProductsContent,
  SharedContent,
  SiteContent,
  WhereToBuyContent,
} from "@/lib/types";

/* eslint-disable @next/next/no-img-element */

export function Hero({ data }: { data: HomeContent["hero"] }) {
  return (
    <section className="hero">
      <img className="hero__bg" src={data.image} alt="" />
      <div className="hero__body">
        <div className="hero__col">
          <span className="hero__pill">{data.pill}</span>
          <h1 className="display">
            <span>{data.titleLine1}</span>
            <span className="gold">{data.titleLine2}</span>
          </h1>
          <p className="hero__text just">{data.text}</p>
          <div className="hero__btns">
            <SmartLink href={data.primary.href} className="btn">
              {data.primary.label}
            </SmartLink>
            <SmartLink href={data.secondary.href} className="btn btn--outline">
              {data.secondary.label}
            </SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stats({ items }: { items: string[] }) {
  return (
        <div className="stats">
      <Marquee seconds={Math.max(items.length * 7, 24)}>
        {items.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </Marquee>
    </div>
  );
}

export function AboutTeaser({ data }: { data: HomeContent["about"] }) {
  return (
    <section className="split about-teaser">
      <div className="media-card">
        <img src={data.image} alt="" />
      </div>
      <div className="about-teaser__text">
        <p className="eyebrow">{data.eyebrow}</p>
        <h2 className="display h2">{data.title}</h2>
        <p className="body just">{data.text}</p>
        <SmartLink href={data.button.href} className="btn">
          {data.button.label}
          <IconArrow />
        </SmartLink>
      </div>
    </section>
  );
}

export function Customers({ data }: { data: SharedContent["customers"] }) {
  return (
    <>
      <div className="rule-gold" />
      <section className="customers">
        <h2 className="display">{data.title}</h2>
                <div className="customers__row">
          <Marquee seconds={Math.max(data.logos.length * 6, 24)}>
            {data.logos.map((l, i) =>
              l.url ? (
                <a key={i} href={l.url} target="_blank" rel="noopener noreferrer">
                  <img src={l.image} alt={l.name} />
                </a>
              ) : (
                <img key={i} src={l.image} alt={l.name} />
              )
            )}
          </Marquee>
        </div>
      </section>
    </>
  );
}

export function ProductsSection({
  data,
  showEyebrow,
}: {
  data: ProductsContent;
  showEyebrow: boolean;
}) {
  return (
    <section className={"products" + (showEyebrow ? " products--home" : "")}>
      {showEyebrow && data.eyebrow ? <p className="eyebrow">{data.eyebrow}</p> : null}
      <h2 className="display xl">{data.title}</h2>

            {data.items.map((p, i) => {
        const rev = i % 2 === 1; // image on the right for every second product
        const image = (
          <div className="pcard">{p.image ? <img src={p.image} alt={p.title} /> : null}</div>
        );
        const text = (
          <div className="prow__text">
            {p.label ? <p className="label">{p.label}</p> : null}
            <h3 className="display h3">{p.title}</h3>
            <p className="body">{p.text}</p>
          </div>
        );
        return (
          <Fragment key={i}>
            {i > 0 && <hr />}
            <div className={"prow" + (i === 0 ? " prow--first" : "") + (rev ? " prow--rev" : "")}>
              {rev ? text : image}
              {rev ? image : text}
            </div>
          </Fragment>
        );
      })}
    </section>
  );
}

export function UsesSection({ data }: { data: SharedContent["uses"] }) {
  return (
    <>
      <div className="rule-gold" />
      <section className="uses">
        <h2 className="display">{data.title}</h2>
        <div className="uses__frames">
          {data.items.map((it, i) => (
            <div className="frame" key={i}>
              {/* photo and label share one slanted clip, so the label follows the diagonal */}
              <div className="frame__clip">
                <img src={it.image} alt={it.label} />
                <div className="frame__label display">{it.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function BuySection({
  data,
  showEyebrow,
}: {
  data: WhereToBuyContent;
  showEyebrow: boolean;
}) {
  return (
    <section className={"buy" + (showEyebrow ? "" : " buy--page")}>
      {showEyebrow && data.eyebrow ? <p className="eyebrow">{data.eyebrow}</p> : null}
      <h2 className="display">{data.title}</h2>

            {data.items.map((c, i) => {
        const rev = i % 2 === 1; // image on the left for every second card
        const text = (
          <div className="btext">
            <h3 className="display h3">{c.title}</h3>
            {paragraphs(c.text).map((p, j) => (
              <p key={j}>{p}</p>
            ))}
            {c.button?.label ? (
              <SmartLink href={c.button.href} className="btn">
                {c.button.label}
                <IconArrow />
              </SmartLink>
            ) : null}
          </div>
        );
        const image = (
          <div className="bimg">{c.image ? <img src={c.image} alt={c.title} /> : null}</div>
        );
        return (
          <div key={i} className={"bcard " + (rev ? "bcard--bulk" : "bcard--retail")}>
            {c.tag ? <span className="pill display">{c.tag}</span> : null}
            {rev ? image : text}
            {rev ? text : image}
          </div>
        );
      })}
    </section>
  );
}

export function QuoteSection({
  data,
  site,
}: {
  data: SharedContent["quote"];
  site: SiteContent;
}) {
  const c = site.contact;
  return (
    <section className="quote" id="quote">
      <div className="quote__left">
        <p className="eyebrow">{data.eyebrow}</p>
        <h2 className="display">{data.title}</h2>

        <div className="quote__block">
          <p className="quote__label">{data.phoneLabel}</p>
          <p className="quote__val">
            {c.phones.map((p, i) => (
              <span key={i}>
                {i > 0 ? ", " : ""}
                <a href={telHref(p)}>{p}</a>
              </span>
            ))}
          </p>
        </div>
        <div className="quote__block">
          <p className="quote__label">{data.emailLabel}</p>
          <p className="quote__val">
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <div className="quote__block">
          <p className="quote__label">{data.addressLabel}</p>
          <p className="quote__val">{c.address}</p>
        </div>
      </div>

      <QuoteForm
        fields={data.fields}
        submitLabel={data.submitLabel}
        successMessage={data.successMessage}
      />
    </section>
  );
}

/* ---------------- About page ---------------- */

export function AboutHero({ data }: { data: AboutContent }) {
  return (
    <section className="split about-hero">
      <div className="media-card">
        <img src={data.image} alt="" />
      </div>
      <div className="about-hero__text">
        <h1 className="display">{data.title}</h1>
        <p className="just">
          <Bold text={data.text} />
        </p>
      </div>
    </section>
  );
}

export function Cards({ items }: { items: AboutContent["cards"] }) {
  return (
    <section className="cards">
      {items.map((c, i) => (
        <div className="card" key={i}>
          <h3 className="display">{c.title}</h3>
          <p className="just">{c.text}</p>
        </div>
      ))}
    </section>
  );
}

export function Founder({ data }: { data: AboutContent["founder"] }) {
  return (
    <section className="founder">
      <h2 className="display">{data.heading}</h2>
      <div className="founder__card">
        <img src={data.photo} alt={data.name} />
        <div>
          <p className="founder__name">{data.name}</p>
          <p className="founder__role">{data.role}</p>
          <hr className="founder__rule" />
          <p className="founder__bio just">{data.bio}</p>
        </div>
      </div>
    </section>
  );
}

export function Community({ data }: { data: AboutContent["community"] }) {
  return (
    <section className="community">
      <p className="eyebrow eyebrow--plain">{data.eyebrow}</p>
      <h2 className="display">{data.title}</h2>
      <p className="just">{data.text}</p>
    </section>
  );
}

export function FindUs({
  data,
  site,
}: {
  data: AboutContent["findUs"];
  site: SiteContent;
}) {
  const c = site.contact;
  const src = mapSrc(data.mapEmbed);
  return (
    <section className="findus">
      <div>
        <h2 className="display">{data.title}</h2>
        <div className="findus__row">
          <span className="ico">
            <IconPin />
          </span>
          <span>{c.address}</span>
        </div>
        <div className="findus__row">
          <span className="ico">
            <IconPhone />
          </span>
          <span>{c.phones.join(", ")}</span>
        </div>
        <div className="findus__row">
          <span className="ico">
            <IconMail />
          </span>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </div>
      </div>
      <div className="map">
        {src ? (
          <iframe
            src={src}
            title="Map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : null}
      </div>
    </section>
  );
}
