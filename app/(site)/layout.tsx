import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getGroup } from "@/lib/content";

// Content lives in data/content.json and is edited at runtime from /admin,
// so these pages are rendered on every request instead of at build time.
export const dynamic = "force-dynamic";

export default function SiteLayout({ children }: { children: ReactNode }) {
  const site = getGroup("site");
  return (
    <>
      <Header site={site} />
      <main>{children}</main>
      <Footer site={site} />
    </>
  );
}
