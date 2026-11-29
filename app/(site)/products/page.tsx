import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ProductsSection } from "@/components/Sections";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { products } = getContent();
  return { title: products.seo.title, description: products.seo.description };
}

export default function ProductsPage() {
  const c = getContent();
  return <ProductsSection data={c.products} showEyebrow={false} />;
}
