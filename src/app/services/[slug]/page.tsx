import type { Metadata } from "next";
import Link from "next/link";
import { SERVICE_PAGES, getServiceBySlug } from "@/lib/site-content";
import { notFound } from "next/navigation";
import { canonical, jsonLd, SITE_NAME } from "@/lib/seo";

const serviceSeo: Record<string, { title: string; description: string }> = {
  "pediatric-physiotherapy": {
    title: "Pediatric Physiotherapy at Prarambh | Jodhpur",
    description:
      "Child physiotherapy at Prarambh in Jodhpur for movement, balance, posture, motor delay and cerebral palsy rehabilitation.",
  },
  "speech-therapy": {
    title: "Child Speech Therapy at Prarambh | Jodhpur",
    description:
      "Speech and language therapy at Prarambh in Jodhpur for speech delay, articulation, autism communication needs and early language development.",
  },
  "occupational-therapy": {
    title: "Occupational Therapy at Prarambh | Jodhpur",
    description:
      "Occupational therapy and sensory integration at Prarambh in Jodhpur for fine motor skills, self-care, attention and daily participation.",
  },
  "behaviour-therapy": {
    title: "Behaviour Therapy at Prarambh | Jodhpur",
    description:
      "Behaviour therapy at Prarambh in Jodhpur for emotional regulation, routines, ADHD support, social skills and constructive coping strategies.",
  },
  "special-education": {
    title: "Special Education at Prarambh | Jodhpur",
    description:
      "Individualized special education at Prarambh in Jodhpur for developmental delay, learning differences and school readiness.",
  },
  "psychological-counselling": {
    title: "Child Counselling at Prarambh | Jodhpur",
    description:
      "Psychological counselling and child guidance at Prarambh in Jodhpur for emotional, social, developmental and family support needs.",
  },
};

export function generateStaticParams() {
  return SERVICE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return { title: "Therapy Service" };
  const seo = serviceSeo[service.slug];
  const url = canonical(`/services/${service.slug}`);
  return {
    title: seo.title,
    description: seo.description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      title: seo.title,
      description: seo.description,
      siteName: SITE_NAME,
      ...(url ? { url } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const service = getServiceBySlug((await params).slug);
  if (!service) notFound();

  const serviceUrl = canonical(`/services/${service.slug}`);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.fullDescription,
    provider: { "@type": "MedicalBusiness", name: SITE_NAME },
    areaServed: [
      { "@type": "City", name: "Jodhpur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
    ...(serviceUrl ? { url: serviceUrl } : {}),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonical("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: canonical("/services"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: serviceUrl,
      },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Who may benefit from ${service.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: "Children whose development or daily participation matches the concerns discussed during assessment may benefit. A professional can explain what is and is not suitable for the child.",
        },
      },
      {
        "@type": "Question",
        name: "Is therapy guaranteed to produce a specific result?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Children's needs and progress differ. Outcomes depend on the child's profile, consistency of support and goals agreed with the family.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([serviceJsonLd, breadcrumbJsonLd, faqJsonLd]),
        }}
      />
      <header className="page-hero">
        <div className="site-container">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <strong>{service.title}</strong>
          </nav>
          <p className="eyebrow">Personalized pediatric care</p>
          <h1>{service.title}</h1>
          <p>{service.headline}</p>
        </div>
      </header>
      <main className="service-detail-page">
        <div className="site-container">
          <section className="service-detail-intro">
            <div className="service-detail-copy">
              <h2>{service.headline}</h2>
              <p>{service.fullDescription}</p>
              <Link href="/contact" className="btn-primary">
                {service.actionLabel}
              </Link>
            </div>
          </section>
          <section className="service-detail-columns">
            <div>
              <h3>Signs that an evaluation may help</h3>
              <ul>
                {service.problems.map((item) => (
                  <li key={`sign-${item}`}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>How therapy works</h3>
              <p>
                Therapy begins with understanding the child&apos;s strengths,
                concerns and family goals. The team uses structured,
                child-friendly activities and reviews progress toward agreed
                functional outcomes. The approach varies by the individual child
                and service.
              </p>
            </div>
          </section>
          <section className="service-detail-columns">
            <div>
              <h3>Potential benefits</h3>
              <ul>
                {service.outcomes.map((item) => (
                  <li key={`benefit-${item}`}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Parent involvement</h3>
              <p>
                Parents help identify priorities and reinforce suitable
                strategies in familiar routines at home and school. Ask the
                therapist which activities are appropriate, how often to
                practise, and how to monitor progress safely.
              </p>
              <Link href="/conditions" className="btn-outline">
                Explore developmental conditions
              </Link>
            </div>
          </section>
          <section className="service-detail-intro">
            <div className="service-detail-copy">
              <h2>Frequently asked questions</h2>
              <h3>Who may benefit from {service.title}?</h3>
              <p>
                Children whose development or daily participation matches the
                concerns described above may benefit from an individual
                assessment. A professional can explain what is and is not
                suitable for the child.
              </p>
              <h3>Is therapy guaranteed to produce a specific result?</h3>
              <p>
                No. Needs and progress differ between children. Outcomes depend
                on the child&apos;s profile, consistency of support and goals
                agreed with the family.
              </p>
              <h3>How do we begin?</h3>
              <p>
                Contact Prarambh in Jodhpur to discuss concerns and arrange an
                assessment. The team can explain the next step and answer
                questions about the service.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
