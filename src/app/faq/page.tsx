import type { Metadata } from "next";
import Link from "next/link";
import FAQAccordion, { type FaqCategory } from "./FAQAccordion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Child Therapy FAQs | Prarambh Child Rehabilitation Centre Jodhpur",
  description:
    "Answers for parents about pediatric assessments, physiotherapy, speech therapy, occupational therapy, first visits and appointments at Prarambh in Jodhpur.",
  path: "/faq",
});

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general-information",
    title: "General Information",
    questions: [
      {
        question: "What support does Prarambh provide?",
        answer:
          "The centre lists pediatric physiotherapy, speech and language therapy, occupational therapy, behaviour therapy, special education, and psychological counselling and child guidance. The appropriate support depends on a child's needs and goals.",
      },
      {
        question: "Where is the centre located?",
        answer:
          "Prarambh Child Rehabilitation Centre is in the Air Force Area of Jodhpur, Rajasthan. Use the directions link on the Contact page to view the map before visiting.",
      },
      {
        question: "Do I need a referral before contacting the centre?",
        answer:
          "A referral is not always needed to make an enquiry. Parents can contact the centre directly to discuss their concerns and ask what the next step may be.",
      },
    ],
  },
  {
    id: "therapy-services",
    title: "Therapy & Services",
    questions: [
      {
        question: "How do we know which therapy may suit our child?",
        answer:
          "The team can discuss your concerns, your child's development, and the goals that matter to your family. Recommendations should be based on the child's individual profile rather than a single symptom or checklist.",
      },
      {
        question: "Can a child receive support from more than one service?",
        answer:
          "The centre offers several disciplines. Where needs overlap, families can ask the team whether a coordinated combination of services is appropriate for their child.",
      },
      {
        question: "What does a therapy session involve?",
        answer:
          "Activities depend on the service and the child's goals. The centre describes using child-friendly, play-based approaches alongside structured practice and family guidance where appropriate.",
      },
    ],
  },
  {
    id: "assessment-first-visit",
    title: "Assessment & First Visit",
    questions: [
      {
        question: "What usually happens during a first visit?",
        answer:
          "The first conversation typically covers your concerns, your child's development history, and how to plan an assessment. The team can explain the next steps after understanding your situation.",
      },
      {
        question: "How long does an initial assessment take?",
        answer:
          "The Conditions page describes a comprehensive initial assessment as approximately 45–60 minutes. The time may depend on the child's needs, so confirm the expected duration when arranging your visit.",
      },
      {
        question: "What should we bring to the first visit?",
        answer:
          "If you have previous reports, school notes, or examples of the concerns you would like to discuss, they may help provide context. Contact the centre before your visit if you need to confirm any specific preparation.",
      },
    ],
  },
  {
    id: "appointments-fees",
    title: "Appointments & Fees",
    questions: [
      {
        question: "How can I book or ask about an appointment?",
        answer:
          "Use the appointment or enquiry form on the Contact page, call +91 70238 78048, or message the centre on WhatsApp. The team can guide you about the next step.",
      },
      {
        question: "Where can I find current fees?",
        answer:
          "Fees are not published in the information available on this website. Please contact the centre directly for current charges and any details relevant to your child's proposed services.",
      },
      {
        question: "How do I change or ask about an appointment?",
        answer:
          "Please call or message the centre directly so the team can advise you. The website does not list a cancellation or rescheduling policy.",
      },
    ],
  },
  {
    id: "development-progress",
    title: "Child Development & Progress",
    questions: [
      {
        question: "Does a developmental sign mean my child has a condition?",
        answer:
          "No single sign or online description can diagnose a child. Development varies, and concerns should be discussed with an appropriately qualified health professional who can consider the child's full history and needs.",
      },
      {
        question: "How is progress reviewed?",
        answer:
          "The centre describes setting goals, monitoring progress, and reviewing plans with families. Ask the treating professional how your child's goals will be recorded and when they will be revisited.",
      },
      {
        question: "Can therapy guarantee a particular outcome?",
        answer:
          "No. Children's needs and responses differ, and therapy cannot guarantee a cure or a specific result. Support is intended to work toward agreed functional and developmental goals, with progress reviewed over time.",
      },
    ],
  },
  {
    id: "parent-involvement",
    title: "Parent Involvement",
    questions: [
      {
        question: "How can parents take part in the therapy plan?",
        answer:
          "The centre describes a family-first approach and parent guidance. Share your observations and priorities with the team, and ask how you can reinforce your child's goals in everyday routines.",
      },
      {
        question: "Will we receive activities to practise at home?",
        answer:
          "Home guidance may be part of a child's plan. Ask the treating professional which activities are suitable, how often to practise them, and what to do if an activity is difficult for your child.",
      },
      {
        question: "Who should I contact if I have a question between visits?",
        answer:
          "Contact the centre by phone at +91 70238 78048 or through WhatsApp. For urgent medical concerns, contact your child's doctor or local emergency service rather than waiting for a therapy appointment.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <div className="page-hero faq-page-hero">
        <div className="site-container faq-hero-content">
          <nav className="flex items-center justify-center gap-2 text-[13px] text-muted mb-4">
            <Link href="/" className="hover:text-teal transition-colors">
              Home
            </Link>
            <span>›</span>
            <span className="text-slate">FAQ</span>
          </nav>
          <p className="faq-eyebrow">A guide for families</p>
          <h1 className="font-serif text-slate mb-3">
            Questions parents often ask
          </h1>
          <p className="mx-auto max-w-2xl text-[16px] text-muted">
            Clear information about services, first visits, and family support
            as you consider what may be right for your child.
          </p>
        </div>
      </div>

      <section className="faq-page-section">
        <div className="site-container">
          <FAQAccordion categories={FAQ_CATEGORIES} />
          <div className="faq-contact-band">
            <div>
              <p>Still have a question?</p>
              <h2>Speak with the Prarambh team</h2>
            </div>
            <Link href="/contact" className="btn-primary">
              Contact the centre
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
