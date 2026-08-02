# ISKCON Miami Website

A modern Next.js site for the Hare Krishna temple in Coconut Grove, Miami.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Stack

- Next.js 15 App Router, React 19, TypeScript
- Tailwind CSS with a custom saffron/plum/cream palette
- Framer Motion for scroll reveals
- Fraunces + Inter via `next/font`
- All 12 routes prerender as static HTML

## Structure

| Path | Purpose |
| --- | --- |
| `/` | Hero, daily rhythm, Deities, morning schedule, festivals |
| `/visit` | Address, driving directions, parking, first-visit guidance |
| `/schedule` | Full Mon–Sat timings and the Sunday feast programme |
| `/deities` | The four Deity groups and the 1970–1989 history timeline |
| `/festivals` | Festival dates through the year |
| `/calendar` | Ekadasi and Vaisnava calendar observances |
| `/classes` | Morning, evening and Spanish-language classes |
| `/donate` | Zelle, PayPal, check and wire transfer |
| `/founder` | Srila Prabhupada, Founder-Acarya |
| `/resources` | Child protection, Vedabase, Vanipedia and more |
| `/contact` | Phone, email, WhatsApp, addresses, social |

## Content

Temple information lives in two files — edit these, not the pages:

- `lib/site.ts` — name, addresses, phone, email, navigation, social links
- `lib/content.ts` — schedule, festivals, calendar, Deities, history, classes, donation methods, resources

## Before going live

- **Social links** in `lib/site.ts` point at the platform home pages. Replace with the temple's actual profile URLs.
- **Donation details** (Zelle address, PayPal link, wire routing, check payee) are deliberately not published; pages direct visitors to the office. Add them if the temple wants them public.
- **Festival and calendar dates** are current as of the 2026 listings and need a yearly refresh.
- **Photography** — the design has no images yet. Deity darshan and festival photos would lift it considerably.

## Deployment

The site is a fully static export (`output: "export"`), so it can be hosted anywhere that serves files — GitHub Pages, Netlify, Cloudflare Pages, S3.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. To enable it once:

**Settings → Pages → Source → GitHub Actions**

The workflow derives `basePath` from the repository name, so a repo named `iskcon-miami-website` publishes to `https://<user>.github.io/iskcon-miami-website/`.

Using a **custom domain** or a `<user>.github.io` repo? The site then lives at the domain root, so set `BASE_PATH` to an empty string in the workflow — otherwise every asset 404s.

### Building locally

```bash
npm run build                                    # exports to out/ for the domain root
GITHUB_PAGES=true BASE_PATH=/my-repo npm run build   # exports with a path prefix
```

To preview a prefixed build the way Pages serves it, place `out/` inside a directory named after the repo and serve the parent:

```bash
mkdir -p /tmp/preview/my-repo && cp -R out/. /tmp/preview/my-repo/
cd /tmp/preview && python3 -m http.server 4321
# → http://localhost:4321/my-repo/
```

Note `npm start` no longer applies — a static export has no server to start.
