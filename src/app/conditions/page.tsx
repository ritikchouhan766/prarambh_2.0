import type { Metadata } from "next";
import Link from "next/link";
import { CONDITIONS, SITE } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Developmental Conditions & Child Therapy Support",
  description:
    "Understand common signs of speech delay, autism, ADHD, cerebral palsy, developmental delay and learning difficulties and explore therapy support in Jodhpur.",
  path: "/conditions",
});

export default function ConditionsPage() {
  return (
    <>
      <div className="page-hero conditions-page-hero">
        <div className="site-container conditions-hero-content">
          <nav className="flex items-center gap-2 text-[13px] text-muted mb-4">
            <Link href="/" className="hover:text-teal transition-colors">
              Home
            </Link>
            <span className="text-muted">›</span>
            <span className="text-slate">Conditions We Treat</span>
          </nav>
          <p className="conditions-eyebrow">Support for growing skills</p>
          <h1 className="font-serif text-slate mb-3">
            Understanding your child&apos;s needs
          </h1>
          <p className="text-muted text-[16px] max-w-[680px]">
            Explore common developmental and movement concerns, what they may
            affect, and the support options available at Prarambh.
          </p>
        </div>
      </div>

      <section className="conditions-page-section">
        <div className="site-container">
          <div className="conditions-intro-row">
            <div>
              <span className="tag-pill">Conditions and concerns</span>
              <h2>Every child has their own pattern of strengths</h2>
              <p>
                A sign on this page is not a diagnosis. If you have concerns
                about your child&apos;s development or movement, discuss them
                with a qualified health professional who can consider the whole
                child.
              </p>
            </div>
            <p className="conditions-guidance">
              These summaries are for general information. They do not replace
              an individual evaluation or medical advice. Support is planned
              around a child&apos;s needs and goals; progress varies and is not
              guaranteed.
            </p>
          </div>

          <div className="condition-grid">
            {CONDITIONS.map((cond) => (
              <article key={cond.title} className="condition-card">
                <header className="condition-card-header">
                  <span className="condition-icon" aria-hidden="true">
                    {cond.icon}
                  </span>
                  <div>
                    <h2>{cond.title}</h2>
                    <p>{cond.overview}</p>
                  </div>
                </header>

                <div className="condition-info-grid">
                  <section className="condition-info-block condition-signs">
                    <h3>Common signs to discuss</h3>
                    <ul>
                      {cond.warnings.map((warning) => (
                        <li key={warning}>{warning}</li>
                      ))}
                    </ul>
                    <p className="condition-note">
                      Signs are prompts for discussion, not diagnostic criteria.
                    </p>
                  </section>

                  <section className="condition-info-block">
                    <h3>Daily life and development</h3>
                    <p>{cond.dailyImpact}</p>
                    <h3 className="condition-subheading">
                      When to consider an evaluation
                    </h3>
                    <p>{cond.professionalEvaluation}</p>
                  </section>
                </div>

                <section className="condition-info-block condition-options">
                  <h3>Support options at Prarambh</h3>
                  <p className="condition-section-intro">
                    Options are considered according to the child&apos;s
                    assessment and agreed goals.
                  </p>
                  <ul>
                    {cond.availableInterventions.map((intervention) => (
                      <li key={intervention}>{intervention}</li>
                    ))}
                  </ul>
                </section>

                <div className="condition-info-grid condition-outcomes">
                  <section className="condition-info-block">
                    <h3>What appropriate support may help with</h3>
                    <ul>
                      {cond.possibleBenefits.map((benefit) => (
                        <li key={benefit}>{benefit}</li>
                      ))}
                    </ul>
                  </section>
                  <section className="condition-info-block condition-limitations">
                    <h3>Important considerations</h3>
                    <ul>
                      {cond.limitations.map((limitation) => (
                        <li key={limitation}>{limitation}</li>
                      ))}
                    </ul>
                  </section>
                </div>
              </article>
            ))}
          </div>

          <div className="conditions-contact-band">
            <div>
              <h2>Talk through your concerns with the team</h2>
              <p>
                Contact Prarambh to ask about services and the next step for
                your family.
              </p>
            </div>
            <div className="conditions-contact-actions">
              <Link href="/contact" className="btn-primary">
                Contact the centre
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
