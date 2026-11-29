import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { BuySection } from "@/components/Sections";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { whereToBuy } = getContent();
  return { title: whereToBuy.seo.title, description: whereToBuy.seo.description };
}

export default function WhereToBuyPage() {
  const c = getContent();
  return <BuySection data={c.whereToBuy} showEyebrow={false} />;
}
