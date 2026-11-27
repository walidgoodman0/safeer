import "server-only";
import { supabaseAdmin } from "./supabase/server";

/** Records the customer's answer on a sent plan (from the plan page or a WhatsApp button). */
export async function recordResponse(planId: string, requestId: string, response: "approved" | "changes") {
  const sb = supabaseAdmin();
  const status = response === "approved" ? "approved" : "changes_requested";
  await sb.from("plans").update({ customer_response: response, responded_at: new Date().toISOString(), status }).eq("id", planId);
  await sb.from("trip_requests").update({ status }).eq("id", requestId);
}
