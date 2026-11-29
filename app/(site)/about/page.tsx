import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import {
  AboutHero,
  Cards,
  Community,
  Customers,
  FindUs,
  Founder,
  Stats,
} from "@/components/Sections";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getContent();
  return { title: about.seo.title, description: about.seo.description };
}

export default async function AboutPage() {
  const c = await getContent();
  return (
    <>
      <AboutHero data={c.about} />
      <Stats items={c.shared.stats} />
      <Cards items={c.about.cards} />
      <Customers data={c.shared.customers} />
      <Founder data={c.about.founder} />
      <Community data={c.about.community} />
      <FindUs data={c.about.findUs} site={c.site} />
    </>
  );
}
