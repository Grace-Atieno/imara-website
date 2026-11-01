# Imara Creatives

The website for Imara Creatives, a small web design studio founded by Grace Atieno Paullette. It presents the studio, its services and prices, selected work, the founder's CV, and a contact form.

## Features

- Home, About, Prices, Projects, Contact, and Founder's CV pages.
- Responsive layouts, system fonts, light/dark color-scheme support, keyboard focus states, and a skip link.
- Server-rendered App Router pages with page metadata, Open Graph metadata, `sitemap.xml`, and `robots.txt`.
- Validated contact form backed by a server-only Resend email API integration.
- Server-side origin checks, a honeypot, bounded request bodies, input validation, and per-instance rate limiting.
- Security headers and a nonce-based Content Security Policy.

There is no database, user authentication, file upload, or admin area in the original site, so none was introduced for this public portfolio.

## Technology

- Next.js 16 App Router and React 19
- TypeScript
- Tailwind CSS 4 alongside the existing site stylesheet
- Zod request validation
- Resend HTTPS API for email delivery
- ESLint and TypeScript checks

## Project layout

```text
app/
  about/page.tsx
  prices/page.tsx
  api/contact/route.ts
  contact/contact-form.tsx
  contact/page.tsx
  cv/page.tsx
  projects/page.tsx
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
lib/
  contact-schema.ts
  rate-limit.ts
proxy.ts                 Security headers and Content Security Policy
styles.css               Preserved site design and responsive styling
```

## Requirements and local setup

Use Node.js 20.9 or newer (Node.js 24 LTS is recommended) and npm.

```sh
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. The pages work without email settings; contact submissions return a clear unavailable message until Resend is configured. To exercise delivery, fill in the variables below in `.env.local` and restart the dev server.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Public canonical site origin, e.g. `https://your-domain.example`; used for metadata and the sitemap. |
| `RESEND_API_KEY` | For contact email | Server-side Resend API key. |
| `IMARA_CONTACT_TO` | For contact email | Destination mailbox for enquiries. |
| `IMARA_CONTACT_FROM` | For contact email | Sender address verified with Resend. |

`.env.example` contains placeholders only. Never commit `.env.local` or real credentials. Use the hosting provider's encrypted environment-variable settings for deployment.

The form fails closed when any email setting is missing or invalid. The visitor's email is used only as `Reply-To`, not as the sender.

## Contact endpoint and operational notes

`POST /api/contact` accepts JSON fields `name`, `email`, `message`, and the optional honeypot `company`. It checks the request origin, caps the request body at 16 KiB, validates all values on the server, and allows five requests per address per hour. Email delivery errors are logged without logging message contents or API credentials.

The rate-limit store is process-local, matching the original handler's per-server limit. It does not coordinate across serverless instances and may reset when an instance restarts. For high-volume production use, configure a shared rate-limit store or an edge/WAF limit before accepting public traffic.

No email provider, credentials, production domain, or deployment account was included in the original project. Create a Resend account, verify a sender domain, and configure its API key before launch. The portfolio pages themselves do not depend on email delivery.

## Development and quality checks

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm start
npm audit --omit=dev
```

GitHub Actions runs lint, type checking, a production build, and the production dependency audit on pushes to `main` and pull requests.

## Architecture and security

- Public content is rendered as React Server Components; only the interactive contact form is a Client Component.
- The contact handler is a Node.js Route Handler. The Resend API key remains server-side.
- Zod validation is enforced by the API, not only by browser constraints.
- A request must have the same origin as the site. The hidden honeypot and request-size bound reduce automated abuse.
- `proxy.ts` adds a per-request nonce CSP, frame denial, MIME sniffing protection, a restrictive referrer policy, and a Permissions Policy. `'unsafe-eval'` is permitted only in development for React debugging; production CSP remains strict. HSTS is sent only in production; enable it only when the production site is HTTPS.
- No database or authentication service is required. There is no client-side storage of contact messages.

## Deployment to Vercel

1. Push the project to a GitHub repository and import it into Vercel.
2. Select the Next.js framework preset. Vercel should use `npm install`/`npm run build`; the production output is managed by Next.js.
3. Create a Resend API key and verify the sender domain. Add `RESEND_API_KEY`, `IMARA_CONTACT_TO`, and `IMARA_CONTACT_FROM` in Vercel's encrypted Environment Variables. Add them to Production and Preview only if those environments should send real mail.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain (for example `https://your-verified-domain.example`) and redeploy after setting it.
5. Add and verify the domain in Vercel, configure the DNS records Vercel provides, and wait for its HTTPS certificate.
6. Submit a real contact-form test and verify that the intended mailbox receives it. Also check `/sitemap.xml`, `/robots.txt`, and the response security headers on the deployed HTTPS site.

Do not enable `includeSubDomains` HSTS unless every subdomain is HTTPS-ready. Vercel deployment, Resend delivery, DNS, and production headers cannot be verified until access to those accounts and settings is available.
