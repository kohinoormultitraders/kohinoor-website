import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import {
  AboutTeaser,
  BuySection,
  Customers,
  Hero,
  ProductsSection,
  QuoteSection,
  Stats,
  UsesSection,
} from "@/components/Sections";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { home } = await getContent();
  return { title: home.seo.title, description: home.seo.description };
}

export default async function HomePage() {
  const c = await getContent();
  return (
    <>
      <Hero data={c.home.hero} />
      <Stats items={c.shared.stats} />
      <AboutTeaser data={c.home.about} />
      <Customers data={c.shared.customers} />
      <ProductsSection data={c.products} showEyebrow />
      <UsesSection data={c.shared.uses} />
      <BuySection data={c.whereToBuy} showEyebrow />
      <QuoteSection data={c.shared.quote} site={c.site} />
    </>
  );
}
