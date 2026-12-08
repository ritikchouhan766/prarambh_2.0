"use client";

import { useState } from "react";

export type FaqCategory = {
  id: string;
  title: string;
  questions: { question: string; answer: string }[];
};

export default function FAQAccordion({
  categories,
}: {
  categories: FaqCategory[];
}) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="faq-content">
      <nav className="faq-category-nav" aria-label="FAQ categories">
        {categories.map((category, index) => (
          <a key={category.id} href={`#${category.id}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {category.title}
          </a>
        ))}
      </nav>

      <div className="faq-category-list">
        {categories.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="faq-category"
            aria-labelledby={`${category.id}-heading`}
          >
            <h2 id={`${category.id}-heading`}>{category.title}</h2>
            <div className="faq-question-list">
              {category.questions.map((item, index) => {
                const questionId = `${category.id}-question-${index}`;
                const answerId = `${questionId}-answer`;
                const isOpen = openQuestion === questionId;

                return (
                  <article className="faq-question" key={questionId}>
                    <h3>
                      <button
                        id={questionId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setOpenQuestion(isOpen ? null : questionId)
                        }
                      >
                        <span>{item.question}</span>
                        <span className="faq-toggle-icon" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      className={`faq-answer ${isOpen ? "open" : ""}`}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                    >
                      <div>
                        <p>{item.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
