# WOT TEAM Guide

Pretty, password-held handbook for the **WOT TEAM**.

Live URL (after SAVAGE attaches the domain): **https://guide.worshippersoftruth.com**

This is **not** the storefront. The shop stays in [WORSHIPPERSOFTRUTH.COM](https://github.com/Worshippers-of-Truth/WORSHIPPERSOFTRUTH.COM). Do not put MDX or this door inside `truth-seekers`.

This repository is **public**. Never commit shop passwords, Stripe secret keys, or `docs/team/WOT-TEAM-LOGINS.txt`. After unlock, the [Logins](content/guide/logins.mdx) chapter points at that private file.

Default branch: **`main`** (GitHub’s default on this empty repo).

---

## Attach `guide.worshippersoftruth.com`

New Vercel project — **not** the storefront project `truth-seekers`.

1. [vercel.com/new](https://vercel.com/new) → Import `Worshippers-of-Truth/GUIDE`.
2. Framework: Next.js. Root: `.` Production branch: **`main`**.
3. Add env (Production + Preview):

   | Key | Value |
   |---|---|
   | `GUIDE_HOLD_ENABLED` | `1` (held) or `0` (public) |
   | `GUIDE_PASSWORD` | the word (easiest) **or** `GUIDE_PASSWORD_HASH` from `pnpm hash-password "the-word"` |
   | `GUIDE_SECRET` | long random string — signs the `wot-guide` cookie |

4. Deploy.
5. Vercel → the GUIDE project → **Domains** → add `guide.worshippersoftruth.com`.
6. Cloudflare DNS for `worshippersoftruth.com`: **CNAME** `guide` → `cname.vercel-dns.com` (or whatever Vercel shows). Do **not** move the apex away from the storefront.

The storefront project keeps `worshippersoftruth.com` and `www`. This project only takes the `guide` subdomain.

---

## How the WOT TEAM sets the guide password

1. Open the **GUIDE** project on Vercel (not `truth-seekers`).
2. Settings → Environment Variables → set `GUIDE_PASSWORD` (write-only — the site never shows it again).
3. Leave `GUIDE_HOLD_ENABLED=1` to keep the gold door. Set `0` to publish without a password.
4. Redeploy. Visit https://guide.worshippersoftruth.com → **Open the door**.
5. The cookie `wot-guide` lasts 30 days. Changing the word closes old doors.

Or generate a hash locally: `pnpm hash-password "the-word"` and paste `GUIDE_PASSWORD_HASH`.

Inside the guide, [Password & hold](https://guide.worshippersoftruth.com/settings) repeats this and can mint a hash to copy. It does not write Vercel env from the browser.

Wrong password always says: *That word does not open this guide.*

---

## Local

```bash
pnpm i
# .env.local is gitignored — copy .env.example
pnpm dev          # http://localhost:1111
pnpm typecheck
pnpm build
```

Default local hold uses `.env.example` placeholders. Put a word in `.env.local` to open the door.

---

## Content map (`content/guide/*.mdx`)

| File | Chapter |
|---|---|
| `index.mdx` | Home — Stripe live-keys TODO on top |
| `start-here.mdx` | First five minutes |
| `todo.mdx` | What is left |
| `faq.mdx` | Opening soon, two emails, Rooms, $4.41 |
| `logins.mdx` | Field labels + link to private GitHub file (no passwords) |
| `buy-now.mdx` | Two SKUs, guest checkout |
| `day-to-day.mdx` | A sale, start to finish |
| `packing.mdx` | Tee-arrive + hardcover in the box |
| `printify.mdx` | Shop `28665275`, on-hold, auto-print off |
| `pirate-ship.mdx` | Spreadsheet labels |
| `stripe.mdx` | Live keys, refund, payout |
| `email.mdx` | `order@` / `admin@` |
| `dashboard.mdx` | Sidebar, Orders, Rooms |
| `what-you-can-edit.mdx` | Dashboard → public URL |
| `four-ways-in.mdx` | Homepage cards 1–4 |
| `videos.mdx` | YouTube channel + paste |
| `teachings.mdx` | Play it on `/learn` |
| `rooms.mdx` | T-POP / NURTUR hold doors |
| `nurtur.mdx` | File on Pages → NURTUR |
| `when-something-breaks.mdx` | Paid but no email / no shirt |

Developer files (`AGENTS.md`, e2e prompts, THE-LIST) stay out of this book.

---

## Voice

WOT TEAM. Public name **YAHOVAH**. **NURTUR** has no E. Gold `#8B6914`, Georgia, cream / warm void. No Kingdom Gate, no shop chrome, no mini-player.
