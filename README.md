# Safeer Travel · سفير

**Live:** https://safeer-travel.netlify.app

Arabic-first (RTL) travel platform. Customers request a trip, staff prepare the plan (with an **internal** AI assistant), and the customer receives the plan with full costs **on WhatsApp** and approves before any booking.

```
safeer/
├─ apps/web/                 Next.js 15 (App Router) + TypeScript + Tailwind
│  ├─ src/app/
│  │  ├─ page.tsx            Home
│  │  ├─ plan/               4-step trip request → server action → trip_requests
│  │  ├─ offers/             Marketplace + offer detail (partner prices hidden)
│  │  ├─ medical/            Medical tourism
│  │  ├─ p/[token]/          Customer plan page (link sent on WhatsApp) + approve / request changes
│  │  ├─ admin/              Staff only: requests list, plan editor, AI draft, costs, approve & send
│  │  ├─ login/              Staff sign-in (Supabase Auth)
│  │  ├─ api/v1/offers/      Public REST API
│  │  ├─ api/whatsapp/webhook/  Meta webhook (button replies → approval)
│  │  ├─ sitemap.ts · robots.ts
│  ├─ src/lib/               ai.ts (internal), whatsapp.ts, data.ts, supabase/, types.ts
│  └─ public/llms.txt
├─ supabase/migrations/0001_init.sql   Schema + Row Level Security
├─ supabase/seed.sql
└─ docs/  openapi.yaml · ROADMAP.md
```

## Run locally (demo mode — no accounts needed)

```bash
npm install
npm run dev          # http://localhost:3000
```

With no Supabase keys the site runs on sample data: forms work but nothing is saved, and `/admin` is open in development only (it is disabled in production demo mode).

## Go live

1. **Supabase** — create a project, then run `supabase/migrations/0001_init.sql` and `supabase/seed.sql` in the SQL editor. Create your staff user in *Authentication → Users*, then:
   ```sql
   update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'you@example.com');
   ```
2. **Env** — copy `apps/web/.env.example` to `apps/web/.env.local` and fill in the Supabase URL, anon key and service role key.
3. **WhatsApp Cloud API** (Meta Business):
   - Get a permanent token and the phone number ID → `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`.
   - Create and get approval for a template named `trip_plan_ready` (Arabic). Body: `أهلاً {{1}}، خطة رحلتك من سفير جاهزة مع التكاليف كاملة. راجعها ووافق من هنا: {{2}}`. Add two quick-reply buttons: `موافق، احجزوا` and `أريد تعديلاً`.
   - Webhook URL: `https://YOUR_DOMAIN/api/whatsapp/webhook`, verify token = `WHATSAPP_VERIFY_TOKEN`, subscribe to `messages`. Set `WHATSAPP_APP_SECRET` so signatures are checked.
4. **Internal AI** — set `AI_PROVIDER` (`anthropic` or `openai`), its API key and `AI_MODEL`. Without a key the admin still works and gets an empty day skeleton.
5. **Deploy** — push to GitHub and import into Vercel with root directory `apps/web`. Add the env vars and set `NEXT_PUBLIC_SITE_URL` to your domain.

## Business rules implemented

| Rule | Where |
|---|---|
| AI is never visible to customers | `lib/ai.ts` is server-only and called from admin actions only; the `plans.ai_generated` flag is internal |
| The plan and its costs reach the customer only after staff approval | `admin/requests/[id]/actions.ts → approveAndSend` |
| Prices are public for Safeer offers only | DB view `offers_public` nulls partner prices; the base `offers` table is staff-only (RLS) |
| Nothing is booked before the customer approves | `/p/[token]` and the webhook set `approved` / `changes_requested` only |

## Scripts
`npm run dev` · `npm run build` · `npm run typecheck`

## Next steps (from the design canvas)
Companies directory + group quote requests, events hub, group rooms (Supabase Realtime; the tables already exist), the accounting suite (tables already exist), customer accounts, English (LTR) version. See `docs/ROADMAP.md`.
