import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { ProductsSection } from "@/components/Sections";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { products } = await getContent();
  return { title: products.seo.title, description: products.seo.description };
}

export default async function ProductsPage() {
  const c = await getContent();
  return <ProductsSection data={c.products} showEyebrow={false} />;
}
