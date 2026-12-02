// Shape of everything the CMS manages. The admin editor is generated from
// lib/schema.ts, which mirrors these types.

export interface Link {
  label: string;
  href: string;
}

export interface Seo {
  title: string;
  description: string;
}

export interface SiteContent {
  name: string;
  logo: string;
  nav: Link[];
  cta: Link;
  contact: { address: string; phones: string[]; email: string };
  footer: {
    description: string;
    tagline: string;
    companyTitle: string;
    contactTitle: string;
    companyLinks: Link[];
    copyright: string;
    credit: string;
    facebook: string;
    instagram: string;
    linkedin: string;
    tiktok: string;
  };
}

export interface HomeContent {
  seo: Seo;
  hero: {
    pill: string;
    titleLine1: string;
    titleLine2: string;
    text: string;
    primary: Link;
    secondary: Link;
    image: string;
  };
  about: {
    eyebrow: string;
    title: string;
    text: string;
    button: Link;
    image: string;
  };
}

export interface AboutContent {
  seo: Seo;
  title: string;
  text: string;
  image: string;
  cards: { title: string; text: string }[];
  founder: {
    heading: string;
    photo: string;
    name: string;
    role: string;
    bio: string;
  };
  community: { eyebrow: string; title: string; text: string };
  findUs: { title: string; mapEmbed: string };
}

export interface ProductRow {
  label: string;
  title: string;
  text: string;
  image: string;
}

export interface ProductsContent {
  seo: Seo;
  eyebrow: string;
  title: string;
  items: ProductRow[];
}

export interface WhereToBuyContent {
  seo: Seo;
  eyebrow: string;
  title: string;
  items: BuyCard[];
}

export interface BuyCard {
  tag: string;
  title: string;
  text: string;
  button: Link; // leave the text empty for no button
  image: string;
}

export interface QuoteField {
  label: string;
  type: "text" | "tel" | "email" | "textarea";
  required: boolean;
}

export interface SharedContent {
  stats: string[];
  customers: { title: string; logos: { name: string; image: string; url: string }[] };
  uses: { title: string; items: { label: string; image: string }[] };
  quote: {
    eyebrow: string;
    title: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
    fields: QuoteField[];
    submitLabel: string;
    successMessage: string;
  };
}

export interface Content {
  site: SiteContent;
  home: HomeContent;
  about: AboutContent;
  products: ProductsContent;
  whereToBuy: WhereToBuyContent;
  shared: SharedContent;
}

export type GroupId = keyof Content;

export interface Submission {
  id: string;
  createdAt: string;
  read: boolean;
  fields: { label: string; value: string }[];
}
