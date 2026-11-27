"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/browser";

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError(null);
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().auth.signInWithPassword({
      email: String(f.get("email")), password: String(f.get("password")),
    });
    setBusy(false);
    if (error) return setError("البريد أو كلمة المرور غير صحيحة");
    router.replace(next);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 font-bold">البريد الإلكتروني<input name="email" type="email" required dir="ltr" autoComplete="email" className="field text-right font-en font-normal" /></label>
      <label className="flex flex-col gap-2 font-bold">كلمة المرور<input name="password" type="password" required dir="ltr" autoComplete="current-password" className="field text-right font-en font-normal" /></label>
      {error && <p role="alert" className="rounded-xl bg-[#FDECEC] p-3 text-sm font-bold text-[#B42318]">{error}</p>}
      <button disabled={busy} className="btn-ocean min-h-[52px]">{busy ? "جارٍ الدخول…" : "دخول"}</button>
    </form>
  );
}
