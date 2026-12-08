# Prarambh Rehabilitation Centre Website

Production Next.js website for **Prarambh Rehabilitation Centre**, Jodhpur, Rajasthan.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Next.js optimized images
- Google Apps Script form proxy
- Schema.org JSON-LD
- Dynamic XML sitemap and robots configuration

## Public routes

| Route               | Purpose                            |
| ------------------- | ---------------------------------- |
| `/`                 | Homepage                           |
| `/services`         | Therapy service directory          |
| `/services/[slug]`  | Individual therapy pages           |
| `/conditions`       | Developmental conditions and signs |
| `/therapist`        | Therapist directory                |
| `/therapist/[slug]` | Individual therapist profiles      |
| `/gallery`          | Clinic and therapy gallery         |
| `/faq`              | Parent FAQ                         |
| `/founder`          | Founder profile                    |
| `/contact`          | Contact, map and appointment forms |

Assessment and careers routes are intentionally not part of the public website.

## Local development

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Configure these variables in `.env.local` or in the hosting platform dashboard.

### `NEXT_PUBLIC_SITE_URL`

Public canonical production domain, for example:

```text
NEXT_PUBLIC_SITE_URL=https://www.prarambhrehab.example
```

Do not include a trailing slash.

This variable is used for:

- Canonical URLs
- Metadata base URL
- Open Graph URLs
- Sitemap URLs
- Robots sitemap declaration
- Structured-data entity URLs

### `FORMS_APPS_SCRIPT_URL`

Server-only Google Apps Script deployment URL used by `/api/form-submit`.

```text
FORMS_APPS_SCRIPT_URL=https://script.google.com/macros/s/deployment-id/exec
```

Do not prefix this variable with `NEXT_PUBLIC_`. Do not place the Apps Script URL in React components, public constants or documentation files.

## Form security

Browser forms submit only to the same-origin Next.js route:

```text
POST /api/form-submit
```

The server route:

- Uses a server-only deployment URL.
- Rejects unknown fields.
- Rejects null bytes and oversized fields.
- Validates form type.
- Validates name and Indian phone number formats.
- Validates email when provided.
- Uses a honeypot field.
- Does not accept arbitrary upstream URL values.

A missing `FORMS_APPS_SCRIPT_URL` safely produces HTTP 503 instead of leaking or guessing an endpoint.

## SEO implementation

- Static metadata for public pages.
- Dynamic metadata for service and therapist detail pages.
- Canonical URLs tied to `NEXT_PUBLIC_SITE_URL`.
- Open Graph and Twitter metadata.
- Organization, LocalBusiness, MedicalBusiness, WebSite, Service, Person, BreadcrumbList and FAQ structured data.
- `/sitemap.xml` generated from public routes.
- `/robots.txt` with public crawling permissions and the sitemap URL.
- Single H1 on public pages.
- Internal service, condition, FAQ and contact linking.
- Descriptive image alternatives.
- Optimized WebP gallery assets.
- Branded social sharing artwork.

SEO databases are stored in `seo/`:

- `keyword-research.json`
- `keyword-research.csv`
- `keyword-clusters.json`
- `social-media-hashtags.json`
- `SEO-AUDIT.md`
- `PRODUCTION-CHECKLIST.md`
- `REQUIREMENT-CHECKLIST.md`

Keyword search volume and competition fields are intentionally marked for external validation and are not fabricated.

## Business details

Business details are centralized in `src/lib/constants.ts`:

- Name
- Phone
- WhatsApp number
- Email
- Full Jodhpur address
- Postal code
- Google Maps link
- Opening hours

Before deployment, verify the address and opening hours against Google Business Profile and update all displayed details together.

## Images

Run the optimization utility when source gallery or service images change:

```powershell
node scripts/optimize-images.mjs
```

It creates WebP gallery derivatives and a 1200×630 social sharing image.

## Production build

```powershell
npm run build
npm start
```

Before deployment:

1. Set both environment variables in the production hosting dashboard.
2. Confirm HTTPS and canonical domain routing.
3. Redirect `www` and bare domain variants to one canonical domain.
4. Verify the sitemap contains URLs.
5. Verify the robots file includes the sitemap URL.
6. Submit the sitemap to Google Search Console and Bing Webmaster Tools.
7. Verify Google Business Profile NAP details.
8. Configure GA4 only with an approved measurement ID.

## Sensitive information

Do not commit:

- `.env.local`
- Apps Script deployment URLs
- API keys
- OAuth secrets
- Client secrets
- Private certificates
- Passwords or access tokens

Use `.env.example` only for placeholders. Public business contact information is intentionally shared on the website and should remain limited to what the business approves for publication.
