import "server-only";
import { redirect } from "next/navigation";
import { isDemo } from "./env";
import { supabaseServer } from "./supabase/server";

/**
 * Guards every admin page and admin server action.
 * Demo mode (no Supabase) lets you browse the admin UI with sample data — never deploy without Supabase.
 */
export async function requireStaff() {
  if (isDemo) {
    if (process.env.NODE_ENV === "production") throw new Error("Admin is disabled in demo mode");
    return { userId: "demo", demo: true as const };
  }
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login?next=/admin");
  const { data: profile } = await sb.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || !["staff", "admin"].includes(profile.role)) redirect("/");
  return { userId: user.id, demo: false as const };
}
