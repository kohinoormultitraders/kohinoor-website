import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { BuySection } from "@/components/Sections";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { whereToBuy } = await getContent();
  return { title: whereToBuy.seo.title, description: whereToBuy.seo.description };
}

export default async function WhereToBuyPage() {
  const c = await getContent();
  return <BuySection data={c.whereToBuy} showEyebrow={false} />;
}
