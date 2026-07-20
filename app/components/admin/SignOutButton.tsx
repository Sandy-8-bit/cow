"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const HIDE = "#6B4A32";

export default function SignOutButton() {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleSignOut}
      className="rounded-sm border px-4 py-1.5 font-body text-sm font-medium"
      style={{ borderColor: `${HIDE}33`, color: HIDE }}
    >
      Sign Out
    </button>
  );
}