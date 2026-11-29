import Link from "next/link";
import { schema } from "@/lib/schema";
import { groupPage } from "@/lib/groupMeta";
import { readSubmissions } from "@/lib/submissions";
import { listMedia } from "@/lib/media";

export default function Dashboard() {
  const subs = readSubmissions();
  const unread = subs.filter((s) => !s.read).length;
  return (
    <div className="adm-page">
      <h1 className="adm-h1">Welcome</h1>
      <p className="adm-lead">
        Every piece of text, image, link and contact detail on the website is editable here. Pick a
        section, change it, press <b>Save</b> — the website updates straight away.
      </p>

      <div className="adm-cards">
        {schema.map((g) => (
          <Link key={g.id} href={`/admin/edit/${g.id}`} className="adm-card">
            <h2>{g.title}</h2>
            <p>{g.description}</p>
            <span className="adm-card__go">Edit →</span>
          </Link>
        ))}
        <Link href="/admin/media" className="adm-card">
          <h2>Images</h2>
          <p>{listMedia().length} uploaded. Upload, preview and delete images.</p>
          <span className="adm-card__go">Open →</span>
        </Link>
        <Link href="/admin/enquiries" className="adm-card">
          <h2>Quote requests {unread ? <b className="adm-badge">{unread} new</b> : null}</h2>
          <p>{subs.length} received through the “Request a quote” form.</p>
          <span className="adm-card__go">Open →</span>
        </Link>
      </div>
      <p className="adm-muted">
        Tip: pages you can open — {Array.from(new Set(Object.values(groupPage))).map((p, i) => (
          <span key={p}>{i ? ", " : ""}<a href={p} target="_blank" rel="noreferrer">{p === "/" ? "Home" : p}</a></span>
        ))}
      </p>
    </div>
  );
}
