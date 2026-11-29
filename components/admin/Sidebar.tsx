"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Sidebar({
  groups,
  unread,
}: {
  groups: { id: string; title: string }[];
  unread: number;
}) {
  const path = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const item = (href: string, label: string, badge?: number) => (
    <Link
      key={href}
      href={href}
      className={"adm-nav__link" + (path === href ? " is-active" : "")}
    >
      <span>{label}</span>
      {badge ? <b className="adm-badge">{badge}</b> : null}
    </Link>
  );

  return (
    <aside className="adm-side">
      <Link href="/admin" className="adm-side__brand">
        <img src="/images/logo.png" alt="" />
        <span>Content manager</span>
      </Link>
      <nav className="adm-nav">
        {item("/admin", "Dashboard")}
        <p className="adm-nav__title">Edit content</p>
        {groups.map((g) => item(`/admin/edit/${g.id}`, g.title))}
        <p className="adm-nav__title">Manage</p>
        {item("/admin/media", "Images")}
        {item("/admin/enquiries", "Quote requests", unread)}
      </nav>
      <div className="adm-side__foot">
        <a href="/" target="_blank" rel="noreferrer" className="adm-nav__link">View website ↗</a>
        <button className="adm-nav__link adm-linkbtn" onClick={logout}>Sign out</button>
      </div>
    </aside>
  );
}
