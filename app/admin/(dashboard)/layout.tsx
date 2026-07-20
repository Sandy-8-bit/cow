import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/app/components/admin/SignOutButton";
import { fraunces, karla } from "@/lib/fonts";

const HIDE = "#6B4A32";
const CREAM = "#F7EFDD";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className={`${fraunces.variable} ${karla.variable} min-h-screen`} style={{ backgroundColor: CREAM }}>
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div>
          <p className="font-display text-lg font-semibold" style={{ color: HIDE }}>
            Gallery Admin
          </p>
          <p className="font-body text-xs" style={{ color: `${HIDE}99` }}>{user.email}</p>
        </div>
        <SignOutButton />
      </header>
      <main className="px-6 pb-16 sm:px-10">{children}</main>
    </div>
  );
}