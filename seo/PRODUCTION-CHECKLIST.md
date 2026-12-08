# Production SEO Deployment Checklist

## 1. Domain and Environment

- Purchase or select the final canonical HTTPS domain.
- Set `NEXT_PUBLIC_SITE_URL=https://your-domain.example` in the production hosting environment.
- Do not use `www` and bare-domain variants for both canonical versions; redirect one to the other with HTTPS as the canonical form.
- Redeploy and verify all canonical tags point only to the selected domain.

## 2. Search Console

- Add the domain or URL-prefix property for the exact canonical domain.
- Verify ownership using DNS recommended for domain properties, or hosting verification as needed.
- Submit `https://your-domain.example/sitemap.xml`.
- Inspect the home, services, conditions, FAQ, therapist and contact URLs.
- Request indexing for the home page and major service pages after deployment.

## 3. Google Business Profile

- Claim or verify the Prarambh listing.
- Confirm exact name, House no 45A address, 342011 postal code, phone and website URL.
- Add verified services, real clinic photos, opening hours and appointment link.
- Add genuine customer updates and respond to legitimate reviews.
- Do not add unverified ratings or unsupported claims.

## 4. Analytics and Monitoring

- Create GA4 property and add only the public measurement ID via a privacy-reviewed implementation.
- Verify Search Console is linked to GA4.
- Add Bing Webmaster Tools ownership and sitemap submission.
- Monitor coverage, canonical selection, mobile usability and Core Web Vitals.

## 5. Backlinks and Content

- Submit NAP details consistently to reputable local directories.
- Build genuine links from trusted local institutions, community organizations and relevant healthcare resources.
- Publish original parent guides and therapy articles gradually; avoid thin duplicate pages.
- Keep business claims, qualifications and medical outcomes accurate and reviewable.

## 6. Technical Verification

- Test `/`, `/services`, all six service detail routes, `/conditions`, `/therapist`, all therapist profiles, `/gallery`, `/faq`, `/founder`, `/contact` and `/404`.
- Verify `/sitemap.xml` and `/robots.txt`.
- Confirm status codes, title tags, descriptions, canonical tags, one H1 per page and valid links.
- Validate JSON-LD in Google's Rich Results test or Schema.org validator.
- Run desktop and mobile performance checks and resolve real LCP, INP and CLS issues.
