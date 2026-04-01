"use client";

import { useState } from "react";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
            Perguntas Frequentes
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-surface-900 sm:text-4xl">
            Tire suas dúvidas sobre o sistema para academia
          </h2>
        </div>

        <div className="mt-12 divide-y divide-surface-200">
          {faqItems.map((item, index) => (
            <div key={index} className="py-5">
              <button
                type="button"
                className="flex w-full items-start justify-between text-left"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
              >
                <h3 className="font-heading text-lg font-semibold text-surface-900 pr-4">
                  {item.question}
                </h3>
                <svg
                  className={`mt-1 h-5 w-5 shrink-0 text-surface-700 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <p className="mt-3 text-surface-700 leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
