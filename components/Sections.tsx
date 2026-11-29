import { SmartLink } from "./SmartLink";
import { IconArrow, IconMail, IconPhone, IconPin } from "./Icons";
import { QuoteForm } from "./QuoteForm";
import { Bold, paragraphs } from "./Text";
import { mapSrc } from "@/lib/content";
import { telHref } from "@/lib/util";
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
      {items.map((s, i) => (
        <span key={i}>{s}</span>
      ))}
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
          {data.logos.map((l, i) =>
            l.url ? (
              <a key={i} href={l.url} target="_blank" rel="noopener noreferrer">
                <img src={l.image} alt={l.name} />
              </a>
            ) : (
              <img key={i} src={l.image} alt={l.name} />
            )
          )}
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

      <div className="prow prow--first">
        <div className="pcard">
          <img src={data.retail.image} alt="" />
        </div>
        <div className="prow__text">
          <p className="label">{data.retail.label}</p>
          <h3 className="display h3">{data.retail.title}</h3>
          <p className="body">{data.retail.text}</p>
        </div>
      </div>

      <hr />

      <div className="prow prow--rev">
        <div className="prow__text">
          <p className="label">{data.bulk.label}</p>
          <h3 className="display h3">{data.bulk.title}</h3>
          <p className="body">{data.bulk.text}</p>
        </div>
        <div className="pcard">
          <img src={data.bulk.image} alt="" />
        </div>
      </div>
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
              <div className="frame__clip">
                <img src={it.image} alt={it.label} />
              </div>
              <div className="frame__label display">{it.label}</div>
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

      <div className="bcard bcard--retail">
        <span className="pill display">{data.retail.tag}</span>
        <div className="btext">
          <h3 className="display h3">{data.retail.title}</h3>
          {paragraphs(data.retail.text).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="bimg">
          <img src={data.retail.image} alt="" />
        </div>
      </div>

      <div className="bcard bcard--bulk">
        <span className="pill display">{data.bulk.tag}</span>
        <div className="bimg">
          <img src={data.bulk.image} alt="" />
        </div>
        <div className="btext">
          <h3 className="display h3">{data.bulk.title}</h3>
          {paragraphs(data.bulk.text).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <SmartLink href={data.bulk.button.href} className="btn">
            {data.bulk.button.label}
            <IconArrow />
          </SmartLink>
        </div>
      </div>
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
