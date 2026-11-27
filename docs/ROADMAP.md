# Safeer — Launch roadmap

## MVP · 4 weeks (this codebase)
- Week 1: Supabase project, schema and RLS, staff accounts, deploy to Vercel on your domain.
- Week 2: WhatsApp Business: number verification, `trip_plan_ready` template approval, webhook.
- Week 3: Enter your real offers and prices in the `offers` table. Test the full flow: request → admin draft → costs → send → approval.
- Week 4: Soft launch to your existing audience. Watch the requests list daily.

**Success measure:** time from request to plan sent, and approval rate per plan.

## V1 · 12 weeks
- Admin offer manager (CRUD + images) and customer accounts (my plans and bookings).
- Online payments: Stripe for international cards, plus a local option (e.g. HyperPay) where available. Deposit on approval.
- PDF of the plan attached to the WhatsApp message.
- Companies directory + group quote requests; partner company dashboard.
- Events hub with WhatsApp/email reminders.
- English (LTR) version.

## V2 · 6 months
- Group rooms: chat (Supabase Realtime), voting, split payments.
- Accounting suite: invoices, quotes, ledger, P&L, VAT, Excel export (tables already in the schema).
- Supplier APIs (flights and hotels) for live availability in the admin editor.
- MCP server so assistants can query public offers (built on `/api/v1/offers`).

## Digital marketing (starter plan)
- **SEO:** one landing page per destination and per tourism type (start with medical, Umrah and Turkey family trips), with FAQ schema. Sitemap and robots are already in place.
- **Social:** short Arabic videos showing a real plan arriving on WhatsApp ("أرسل طلبك وشوف شو بيوصلك"). Use your existing audience on Instagram, TikTok and Facebook for the soft launch.
- **AI discoverability:** keep `llms.txt` and the public offers API current, and use clear factual descriptions on offer pages.
- **WhatsApp:** every page has a WhatsApp entry point; reply-time is the main sales lever.
