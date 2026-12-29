import { cookies } from "next/headers";
import { AdminDashboard } from "@/components/AdminDashboard";
import { AdminLogin } from "@/components/AdminLogin";
import { ADMIN_COOKIE, adminPasswordConfigured, adminSessionValid } from "@/lib/admin-password";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leads", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const configured = adminPasswordConfigured();
  const token = (await cookies()).get(ADMIN_COOKIE)?.value ?? "";
  const signedIn = configured && (await adminSessionValid(token));

  if (!signedIn) {
    return (
      <main className="legal" id="content">
        <div className="wrap card">
          <h1>Owner leads</h1>
          {configured ? (
            <>
              <p>Enter the owner password to open the leads dashboard.</p>
              <AdminLogin />
            </>
          ) : (
            <p>The leads dashboard stays locked until the owner password is set.</p>
          )}
        </div>
      </main>
    );
  }

  return <AdminDashboard viewerLabel="Owner" />;
}
