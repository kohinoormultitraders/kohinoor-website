import { redirect } from "next/navigation";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="adm-login">
      <div className="adm-login__card">
        <img src="/images/logo.png" alt="Kohinoor Charcoal" className="adm-login__logo" />
        <h1>Content manager</h1>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="adm-alert">
            Admin isn’t set up yet. Copy <code>.env.example</code> to <code>.env.local</code>, set
            <code> ADMIN_PASSWORD</code> and <code>ADMIN_SECRET</code>, then restart the server.
          </p>
        )}
      </div>
    </div>
  );
}
