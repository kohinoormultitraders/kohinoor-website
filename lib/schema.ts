// Describes every editable field. The admin panel builds its forms from this,
// so adding a field here (and using it in a component) makes it editable.

export type Field =
  | { type: "text" | "url" | "image"; key: string; label: string; help?: string }
  | { type: "textarea"; key: string; label: string; help?: string; rows?: number }
  | { type: "boolean"; key: string; label: string; help?: string }
  | { type: "select"; key: string; label: string; options: { value: string; label: string }[] }
  | { type: "strings"; key: string; label: string; help?: string; addLabel?: string }
  | { type: "group"; key: string; label: string; fields: Field[] }
  | { type: "list"; key: string; label: string; itemLabel: string; fields: Field[]; help?: string };

export interface GroupSchema {
  id: string;
  title: string;
  description: string;
  fields: Field[];
}

const seo: Field = {
  type: "group",
  key: "seo",
  label: "Search engine & browser tab",
  fields: [
    { type: "text", key: "title", label: "Page title" },
    { type: "textarea", key: "description", label: "Description", rows: 3 },
  ],
};

const link = (key: string, label: string): Field => ({
  type: "group",
  key,
  label,
  fields: [
    { type: "text", key: "label", label: "Text" },
    { type: "url", key: "href", label: "Link", help: "e.g. /about, /#quote or https://…" },
  ],
});

const productList: Field = {
  type: "list",
  key: "items",
  label: "Products",
  itemLabel: "Product",
  help: "Shown in this order on the Products page and the Home page. Images alternate left / right automatically.",
  fields: [
    { type: "text", key: "label", label: "Small label (gold)" },
    { type: "text", key: "title", label: "Heading" },
    { type: "textarea", key: "text", label: "Text", rows: 4 },
    { type: "image", key: "image", label: "Image" },
  ],
};

export const schema: GroupSchema[] = [
  {
    id: "site",
    title: "Header, footer & contact details",
    description:
      "Logo, menu, the header button, footer text and the phone / email / address used across the whole site.",
    fields: [
      { type: "text", key: "name", label: "Site name" },
      { type: "image", key: "logo", label: "Logo (header & footer)" },
      {
        type: "list",
        key: "nav",
        label: "Menu links",
        itemLabel: "Link",
        fields: [
          { type: "text", key: "label", label: "Text" },
          { type: "url", key: "href", label: "Link" },
        ],
      },
      link("cta", "Header button"),
      {
        type: "group",
        key: "contact",
        label: "Contact details",
        fields: [
          { type: "text", key: "address", label: "Address" },
          { type: "strings", key: "phones", label: "Phone numbers", addLabel: "Add phone number" },
          { type: "text", key: "email", label: "Email" },
        ],
      },
      {
        type: "group",
        key: "footer",
        label: "Footer",
        fields: [
          { type: "textarea", key: "description", label: "Description", rows: 4 },
          { type: "text", key: "tagline", label: "Script tagline" },
          { type: "text", key: "companyTitle", label: "Left column title" },
          {
            type: "list",
            key: "companyLinks",
            label: "Left column links",
            itemLabel: "Link",
            fields: [
              { type: "text", key: "label", label: "Text" },
              { type: "url", key: "href", label: "Link" },
            ],
          },
          { type: "text", key: "contactTitle", label: "Contact column title" },
          { type: "text", key: "copyright", label: "Copyright line" },
          { type: "text", key: "credit", label: "Credit line" },
          { type: "url", key: "facebook", label: "Facebook link", help: "Leave empty to keep the icon unlinked." },
          { type: "url", key: "instagram", label: "Instagram link" },
          { type: "url", key: "linkedin", label: "LinkedIn link" },
          { type: "url", key: "tiktok", label: "TikTok link" },
        ],
      },
    ],
  },
  {
    id: "home",
    title: "Home page",
    description: "The top banner and the “About us” teaser. Other Home sections are edited in their own groups.",
    fields: [
      seo,
      {
        type: "group",
        key: "hero",
        label: "Top banner",
        fields: [
          { type: "text", key: "pill", label: "Outlined tag" },
          { type: "text", key: "titleLine1", label: "Heading – line 1 (white)" },
          { type: "text", key: "titleLine2", label: "Heading – line 2 (gold)" },
          { type: "textarea", key: "text", label: "Text", rows: 3 },
          link("primary", "Gold button"),
          link("secondary", "Outlined button"),
          { type: "image", key: "image", label: "Banner image (bag on fire)", help: "Best at about 800 × 856 px; the left edge fades into black." },
        ],
      },
      {
        type: "group",
        key: "about",
        label: "About us teaser",
        fields: [
          { type: "text", key: "eyebrow", label: "Small label" },
          { type: "text", key: "title", label: "Heading" },
          { type: "textarea", key: "text", label: "Text", rows: 4 },
          link("button", "Button"),
          { type: "image", key: "image", label: "Image" },
        ],
      },
    ],
  },
  {
    id: "about",
    title: "About page",
    description: "Everything on the About page.",
    fields: [
      seo,
      { type: "text", key: "title", label: "Main heading" },
      {
        type: "textarea",
        key: "text",
        label: "Intro text",
        rows: 8,
        help: "Wrap words in **double stars** to make them bold.",
      },
      { type: "image", key: "image", label: "Image" },
      {
        type: "list",
        key: "cards",
        label: "Vision / Mission / Values cards",
        itemLabel: "Card",
        fields: [
          { type: "text", key: "title", label: "Title" },
          { type: "textarea", key: "text", label: "Text", rows: 4 },
        ],
      },
      {
        type: "group",
        key: "founder",
        label: "Founder",
        fields: [
          { type: "text", key: "heading", label: "Section heading" },
          { type: "image", key: "photo", label: "Photo", help: "Square photo works best; it is shown in a circle." },
          { type: "text", key: "name", label: "Name" },
          { type: "text", key: "role", label: "Role" },
          { type: "textarea", key: "bio", label: "Message", rows: 6 },
        ],
      },
      {
        type: "group",
        key: "community",
        label: "Community",
        fields: [
          { type: "text", key: "eyebrow", label: "Small label" },
          { type: "text", key: "title", label: "Heading" },
          { type: "textarea", key: "text", label: "Text", rows: 8 },
        ],
      },
      {
        type: "group",
        key: "findUs",
        label: "Find us",
        fields: [
          { type: "text", key: "title", label: "Heading" },
          {
            type: "textarea",
            key: "mapEmbed",
            label: "Google Maps embed",
            rows: 3,
            help: "In Google Maps: Share → Embed a map → copy the HTML and paste it here (or paste just the https:// link inside src=\"…\").",
          },
        ],
      },
    ],
  },
  {
    id: "products",
    title: "Products (page + Home section)",
    description: "Used on the Products page and in the “Our products” section of the Home page.",
    fields: [
      seo,
      { type: "text", key: "eyebrow", label: "Small label (Home page only)" },
      { type: "text", key: "title", label: "Big heading" },
      productList,
    ],
  },
  {
    id: "whereToBuy",
    title: "Where to buy (page + Home section)",
    description: "Used on the Where to buy page and in the matching section of the Home page.",
    fields: [
      seo,
      { type: "text", key: "eyebrow", label: "Small label (Home page only)" },
      { type: "text", key: "title", label: "Heading" },
      {
        type: "group",
        key: "retail",
        label: "Retail card",
        fields: [
          { type: "text", key: "tag", label: "Tag" },
          { type: "text", key: "title", label: "Heading" },
          { type: "textarea", key: "text", label: "Text", rows: 6, help: "Leave a blank line to start a new paragraph." },
          { type: "image", key: "image", label: "Image" },
        ],
      },
            {
        type: "list",
        key: "items",
        label: "Cards",
        itemLabel: "Card",
        help: "Shown in this order on the Where to buy page and the Home page. Layout alternates automatically.",
        fields: [
          { type: "text", key: "tag", label: "Tag (gold pill)" },
          { type: "text", key: "title", label: "Heading" },
          { type: "textarea", key: "text", label: "Text", rows: 6, help: "Leave a blank line to start a new paragraph." },
          link("button", "Button (leave the text empty for no button)"),
          { type: "image", key: "image", label: "Image" },
        ],
      },
    ],
  },
  {
    id: "shared",
    title: "Shared sections",
    description:
      "Gold feature strip, customer logos, “Perfect for multiple uses” and the quote form. Shown on the Home page (strip and customers also on About).",
    fields: [
      { type: "strings", key: "stats", label: "Gold strip items", addLabel: "Add item" },
      {
        type: "group",
        key: "customers",
        label: "Customers",
        fields: [
          { type: "text", key: "title", label: "Heading" },
          {
            type: "list",
            key: "logos",
            label: "Customer logos",
            itemLabel: "Customer",
            fields: [
              { type: "text", key: "name", label: "Name (for accessibility)" },
              { type: "image", key: "image", label: "Logo", help: "Transparent or black background works best." },
              { type: "url", key: "url", label: "Link (optional)" },
            ],
          },
        ],
      },
      {
        type: "group",
        key: "uses",
        label: "Perfect for multiple uses",
        fields: [
          { type: "text", key: "title", label: "Heading" },
          {
            type: "list",
            key: "items",
            label: "Photos",
            itemLabel: "Photo",
            fields: [
              { type: "text", key: "label", label: "Caption" },
              { type: "image", key: "image", label: "Photo", help: "Landscape photo, about 300 × 220 px or larger." },
            ],
          },
        ],
      },
      {
        type: "group",
        key: "quote",
        label: "Request a quote",
        fields: [
          { type: "text", key: "eyebrow", label: "Small label" },
          { type: "text", key: "title", label: "Heading" },
          { type: "text", key: "phoneLabel", label: "Phone label" },
          { type: "text", key: "emailLabel", label: "Email label" },
          { type: "text", key: "addressLabel", label: "Address label" },
          {
            type: "list",
            key: "fields",
            label: "Form fields",
            itemLabel: "Field",
            fields: [
              { type: "text", key: "label", label: "Label" },
              {
                type: "select",
                key: "type",
                label: "Type",
                options: [
                  { value: "text", label: "Single line" },
                  { value: "tel", label: "Phone" },
                  { value: "email", label: "Email" },
                  { value: "textarea", label: "Multi-line" },
                ],
              },
              { type: "boolean", key: "required", label: "Required" },
            ],
          },
          { type: "text", key: "submitLabel", label: "Button text" },
          { type: "textarea", key: "successMessage", label: "Message after sending", rows: 2 },
        ],
      },
    ],
  },
];
