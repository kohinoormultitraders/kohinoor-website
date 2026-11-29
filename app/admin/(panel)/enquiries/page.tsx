import { Enquiries } from "@/components/admin/Enquiries";
import { readSubmissions } from "@/lib/submissions";

export default async function EnquiriesPage() {
  return (
    <div className="adm-page">
      <h1 className="adm-h1">Quote requests</h1>
      <p className="adm-lead">Messages sent through the “Request a quote” form on the website.</p>
      <Enquiries initial={await readSubmissions()} />
    </div>
  );
}
