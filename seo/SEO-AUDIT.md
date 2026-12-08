# Prarambh Complete SEO Audit

## Scope

The project is a Next.js App Router website. Public routes are `/`, `/services`, dynamic `/services/[slug]`, `/conditions`, `/therapist`, dynamic `/therapist/[slug]`, `/gallery`, `/faq`, `/founder`, and `/contact`. Empty assessment and careers directories contain no public pages and are excluded from navigation and sitemap.

## Implemented

- Root metadata, title template, robots, locale, author/publisher fields and social metadata.
- Unique static and dynamic page metadata with canonical URLs.
- Jodhpur, Rajasthan and India-oriented local content and service headings.
- Next.js sitemap and robots conventions.
- Organization, LocalBusiness/MedicalBusiness, WebSite, Service, Person and BreadcrumbList JSON-LD.
- Google Maps embed and verified Google Maps sharing link from existing project data.
- Internal service and condition navigation, breadcrumbs and descriptive links.
- 1,814 unique keyword records across 20 required clusters in JSON and CSV formats.
- Social hashtag database separated from website metadata.

## Accurate Business Data Used

- Name: Prarambh Rehabilitation Centre / Prarambh Child Rehabilitation Center
- Phone: +91 70238 78048
- Email: prarambhrehabilitationcenter@gmail.com
- Address: House no 45A, Golf Course Park Rd, near KV school, Airforce, Jodhpur, Rajasthan 342011
- Instagram: https://www.instagram.com/prarambh_rehab_jodhpur24/

## External Verification Still Required

- Production domain is unavailable, so a canonical base domain must be configured through `NEXT_PUBLIC_SITE_URL` before deployment.
- Google Business Profile ownership, service categories, exact opening hours and review status remain external tasks.
- Search volume and competition fields intentionally use `requires validation`; no invented metrics are stored.
- GA4 and Search Console require account credentials and measurement IDs.
- Bing Webmaster Tools requires separate ownership verification.

## Validation Checklist

- Run production build.
- Request every public route from the running app.
- Confirm metadata and canonical tags.
- Confirm `/sitemap.xml` and `/robots.txt` without a domain are complete after the environment variable is set.
- Validate JSON-LD with Schema.org and Google Rich Results test tools.
- Test mobile, 404, image loading and core appointment forms.

## Final Validation Results

- `npm run build` completed successfully with Next.js 16.3.3.
- Static/public routes were generated successfully; all 21 static pages built.
- HTTP validation confirmed 200 for `/`, `/services`, all six service pages, `/conditions`, `/therapist`, both therapist profiles, `/gallery`, `/faq`, `/founder`, `/contact`, `/sitemap.xml` and `/robots.txt`.
- `/not-a-real-page` returned 404.
- Rendered metadata titles were present on all checked major routes.
- One H1 was found on each checked public route.
- JSON-LD script blocks were present on root, service and therapist routes.
- Canonical output is intentionally inactive until `NEXT_PUBLIC_SITE_URL` is set to the verified production domain.

## Remaining External Dependencies

- Add a verified production domain and set `NEXT_PUBLIC_SITE_URL`.
- Verify Google Business Profile and keep NAP, photos and services accurate.
- Submit sitemap to Search Console and Bing Webmaster Tools.
- Configure GA4 only after the production measurement ID is available.
- Gather and validate review content; never fabricate ratings or qualifications.
- Run keyword volume/competition validation in approved SEO tools.
- Create and publish ongoing original therapy articles and build relevant backlinks.
