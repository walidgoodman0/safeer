import "server-only";

/**
 * WhatsApp Cloud API (Meta). Business-initiated messages outside the 24-hour customer window
 * must use an approved template. We send the template `WHATSAPP_PLAN_TEMPLATE` with two
 * body parameters ({{1}} = customer name, {{2}} = plan link). Create it in Meta Business Manager, e.g.:
 *   "أهلاً {{1}}، خطة رحلتك من سفير جاهزة مع التكاليف كاملة. راجعها ووافق من هنا: {{2}}"
 * and add two quick-reply buttons: "موافق، احجزوا" and "أريد تعديلاً".
 */

const API = "https://graph.facebook.com/v21.0";

export function whatsappConfigured() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);
}

async function post(body: unknown) {
  const res = await fetch(`${API}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`WhatsApp send failed (${res.status}): ${JSON.stringify(json)}`);
  return json as { messages?: { id: string }[] };
}

export function normalizePhone(input: string) {
  return input.replace(/[^\d]/g, "").replace(/^00/, "");
}

export async function sendPlanTemplate(to: string, name: string, link: string) {
  return post({
    messaging_product: "whatsapp",
    to: normalizePhone(to),
    type: "template",
    template: {
      name: process.env.WHATSAPP_PLAN_TEMPLATE ?? "trip_plan_ready",
      language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "ar" },
      components: [{ type: "body", parameters: [{ type: "text", text: name }, { type: "text", text: link }] }],
    },
  });
}

/** Free-form text — only valid within 24h after the customer's last message. */
export async function sendText(to: string, text: string) {
  return post({ messaging_product: "whatsapp", to: normalizePhone(to), type: "text", text: { body: text } });
}
