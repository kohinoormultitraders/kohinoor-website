import type { Content } from "./types";

// Starting content, copied from the approved designs.
// Anything saved in the admin panel (saved in MongoDB) overrides this.
export const defaultContent: Content = {
  site: {
    name: "Kohinoor Charcoal",
    logo: "/images/logo.png",
    nav: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Where to buy", href: "/where-to-buy" },
    ],
    cta: { label: "Request a quote", href: "/#quote" },
    contact: {
      address: "Ramdhuni-1, Sunsari, Nepal",
      phones: ["+977 986-2190289", "980-4337148"],
      email: "kohinoormultitraders@gmail.com",
    },
    footer: {
      description:
        "Kohinoor Multi Traders makes and supplies charcoal from Ramdhuni, Sunsari. We supply hotels and restaurants, and now bring the same product to households in a 2 kg retail pack.",
      tagline: "Your fire, Our fuel",
      companyTitle: "Company",
      contactTitle: "Contact",
      companyLinks: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Products", href: "/products" },
        { label: "Where to buy", href: "/where-to-buy" },
        { label: "Contact", href: "/#quote" },
      ],
      copyright: "© 2026 Kohinoor Charcoal. All Rights Reserved.",
      credit: "Designed & Developed by: Aman Designs",
      facebook: "",
      instagram: "",
      linkedin: "",
      tiktok: "",
    },
  },

  home: {
    seo: {
      title: "Kohinoor Charcoal - Your fire, our fuel",
      description:
        "Premium charcoal with high heat value and a clean, low-ash burn. Made in Nepal for restaurant kitchens and family tables.",
    },
    hero: {
      pill: "Kohinoor Charcoal",
      titleLine1: "Your fire,",
      titleLine2: "Our fuel.",
      text: "Premium charcoal with high heat value and a clean, low-ash burn. Made in Nepal for restaurant kitchens and family tables.",
      primary: { label: "Request a quote", href: "/#quote" },
      secondary: { label: "See our products", href: "/products" },
      image: "/images/hero.jpg",
    },
    about: {
      eyebrow: "About us",
      title: "Charcoal you can rely on, batch after batch.",
      text: "Kohinoor Multi Traders was established in 2080 BS (2023 AD) in Ramdhuni, Sunsari. With our own manufacturing operations, we produce and supply charcoal to restaurants and bulk buyers.",
      button: { label: "Discover Our Story", href: "/about" },
      image: "/images/bags-retail-pair.png",
    },
  },

  about: {
    seo: {
      title: "About — Kohinoor Charcoal",
      description:
        "Kohinoor Charcoal is a product of Kohinoor Multi Traders, a Nepal-based charcoal manufacturing and supply company in Ramdhuni, Sunsari.",
    },
    title: "Charcoal you can rely on, batch after batch.",
    text: "**Kohinoor Charcoal** is a product of **Kohinoor Multi Traders**, a Nepal-based charcoal manufacturing and supply company dedicated to serving restaurants, businesses and customers with dependable charcoal solutions. Established in 2023 and based in Ramdhuni-1, Sunsari, Nepal, we are committed to building a trusted name in the charcoal industry through quality products and reliable service.",
    image: "/images/bags-retail-pair.png",
    cards: [
      {
        title: "Our Vision",
        text: "To become a trusted and recognised charcoal brand in Nepal, known for our commitment to quality, customer satisfaction and long-term growth.",
      },
      {
        title: "Our Mission",
        text: "To manufacture and supply dependable charcoal solutions that meet customer needs while building lasting relationships through reliable service.",
      },
      {
        title: "Core Values",
        text: "We believe in quality, integrity, reliability and customer commitment. These values guide our work and relationships.",
      },
    ],
    founder: {
      heading: "The person behind Kohinoor Charcoal",
      photo: "/images/founder.jpg",
      name: "Radesh Roshan Sony",
      role: "Founder & Owner, Kohinoor Charcoal",
      bio: "Kohinoor Charcoal was built with a vision to deliver quality charcoal products and dependable service. With a hands-on approach to business management, I personally focus on maintaining product quality and customer satisfaction. My goal is to build lasting relationships with our customers through trust, consistency, and reliability.",
    },
    community: {
      eyebrow: "Beyond Business",
      title: "Our commitment to community",
      text: "At Kohinoor Multi Traders, we believe that a successful business is built on more than just products and profits. It is about the people we serve, the relationships we create and the communities we grow with. Being rooted in Ramdhuni, Sunsari, we value our local connections and recognise the importance of contributing to the community around us. We aim to grow responsibly, create meaningful opportunities, build lasting partnerships and make a positive difference wherever our journey takes us. Because for us, true success means moving forward together and creating a better future for generations to come.",
    },
    findUs: {
      title: "Find us at",
      mapEmbed:
        "https://www.google.com/maps?q=Ramdhuni-1%2C%20Sunsari%2C%20Nepal&output=embed",
    },
  },

  products: {
    seo: {
      title: "Products — Kohinoor Charcoal",
      description:
        "Kohinoor Charcoal in a convenient 2 kg retail pack, plus bulk charcoal supply for restaurants, hotels and businesses.",
    },
    eyebrow: "Our products",
    title: "Made for the grill, the tandoor and the home.",
        items: [
      {
        label: "Retail",
        title: "Kohinoor Charcoal, 2 kg",
        text: "A convenient 2 kg package designed for everyday use, bringing Kohinoor Charcoal's quality and reliability closer to your home. Coming soon to your nearest Bhat-Bhateni Supermarket.",
        image: "/images/bags-retail-pair.png",
      },
      {
        label: "Bulk Supply",
        title: "Restaurant supply",
        text: "Ideal for restaurants, hotels and businesses requiring larger quantities. Our bulk charcoal supply offers a convenient solution for your regular business needs.",
        image: "/images/bags-bulk.png",
      },
    ],
  },

  whereToBuy: {
    seo: {
      title: "Where to buy — Kohinoor Charcoal",
      description:
        "Kohinoor Charcoal is coming soon to Bhat-Bhateni Supermarket in a 2 kg retail pack, with direct bulk supply for businesses.",
    },
    eyebrow: "Where to buy",
    title: "On the shelf, and at your kitchen door.",
        items: [
      {
        tag: "Retail",
        title: "Kohinoor Charcoal - Coming soon to Bhat Bhateni Supermarket!",
        text: "We are excited to announce that Kohinoor Charcoal will soon be available in a convenient 2 kg retail package at Bhat-Bhateni Supermarket. Crafted with a focus on quality and reliability, Kohinoor Charcoal is all set to bring you a dependable charcoal option for your everyday needs.\n\nStay tuned for our retail launch!",
        button: { label: "", href: "" },
        image: "/images/bag-single.png",
      },
      {
        tag: "Bulk Supply",
        title: "Kohinoor Charcoal – Your trusted partner for bulk supply",
        text: "Looking for a reliable charcoal supplier? Kohinoor Charcoal provides direct bulk supply to customers and businesses, with a focus on quality, consistency, and dependable service. For bulk orders and inquiries, contact us today!",
        button: { label: "Contact Us", href: "/#quote" },
        image: "/images/bags-bulk-cream.png",
      },
    ],
  },

  shared: {
    stats: [
      "Premium quality coal",
      "High heat value",
      "Clean burn, low ash",
      "Consistent performance",
    ],
    customers: {
      title: "Our valuable customers",
      logos: [
        { name: "Jigri", image: "/images/customer-jigri.png", url: "" },
        { name: "Jheer", image: "/images/customer-jheer.png", url: "" },
        { name: "Michael Grills", image: "/images/customer-michael.png", url: "" },
        { name: "Bajeko Sekuwa", image: "/images/customer-bajeko.png", url: "" },
        { name: "Sekuwa Adda", image: "/images/customer-adda.png", url: "" },
        { name: "Kakako Sekuwa", image: "/images/customer-kakako.png", url: "" },
      ],
    },
    uses: {
      title: "Perfect for multiple uses",
      items: [
        { label: "BBQ", image: "/images/use-bbq.jpg" },
        { label: "Tandoor", image: "/images/use-tandoor.jpg" },
        { label: "Household", image: "/images/use-household.jpg" },
      ],
    },
    quote: {
      eyebrow: "Contact",
      title: "Request a quote",
      phoneLabel: "Phone",
      emailLabel: "Email",
      addressLabel: "Address",
      fields: [
        { label: "Business name", type: "text", required: false },
        { label: "Your name", type: "text", required: true },
        { label: "Phone", type: "tel", required: true },
        { label: "Required quantity", type: "text", required: false },
        { label: "Message", type: "textarea", required: false },
      ],
      submitLabel: "Send Enquiry",
      successMessage: "Thank you! We have received your enquiry and will contact you soon.",
    },
  },
};
