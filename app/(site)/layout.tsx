import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getGroup } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

// Content lives in MongoDB and is edited at runtime from /admin,
// so these pages are rendered on every request instead of at build time.
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const site = await getGroup("site");
  return (
    <>
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
      <Reveal />
    </>
  );
}
