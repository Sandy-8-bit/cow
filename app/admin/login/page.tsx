"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { fraunces, karla } from "@/lib/fonts";

const HIDE = "#6B4A32";
const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const INK = "#2E241C";
const CREAM = "#F7EFDD";
const MILK = "#FFFBF2";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (error) {
      setError("Incorrect email or password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <div
      className={`${fraunces.variable} ${karla.variable} flex min-h-screen items-center justify-center px-5`}
      style={{ backgroundColor: CREAM }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-sm p-8"
        style={{ backgroundColor: MILK }}
      >
        <h1 className="font-display text-2xl font-semibold" style={{ color: HIDE }}>
          Admin Login
        </h1>
        <p className="mt-1 font-body text-sm" style={{ color: `${INK}99` }}>
          Sign in to manage the gallery.
        </p>

        <label className="mt-6 block font-body text-sm font-medium" style={{ color: INK }}>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-sm border px-3 py-2 font-body text-sm outline-none focus:ring-2"
            style={{ borderColor: `${HIDE}33` }}
          />
        </label>

        <label className="mt-4 block font-body text-sm font-medium" style={{ color: INK }}>
          Password
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-sm border px-3 py-2 font-body text-sm outline-none focus:ring-2"
            style={{ borderColor: `${HIDE}33` }}
          />
        </label>

        {error && (
          <p className="mt-3 font-body text-sm" style={{ color: "#B3261E" }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-sm py-2.5 font-body font-semibold transition-opacity disabled:opacity-60"
          style={{ backgroundColor: TURMERIC, color: INK }}
        >
          {loading ? "Signing in…" : "Sign In"}
        </button>

        <p className="mt-4 text-center font-mono text-xs" style={{ color: `${HIDE}99` }}>
          <span style={{ color: CLAY }}>●</span> Gau Seva Trust — staff only
        </p>
      </form>
    </div>
  );
}