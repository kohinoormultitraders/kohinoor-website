import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { schema } from "@/lib/schema";
import { readSubmissions } from "@/lib/submissions";
import { Sidebar } from "@/components/admin/Sidebar";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const unread = readSubmissions().filter((s) => !s.read).length;
  return (
    <div className="adm-shell">
      <Sidebar groups={schema.map((g) => ({ id: g.id, title: g.title }))} unread={unread} />
      <div className="adm-main">{children}</div>
    </div>
  );
}
