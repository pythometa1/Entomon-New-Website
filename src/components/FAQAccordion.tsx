"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FaqSchema } from "@/components/schema/Faq";

interface FaqItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  title?: string;
  items: FaqItem[];
  emitSchema?: boolean;
}

export function FAQAccordion({
  title = "Frequently Asked Questions",
  items,
  emitSchema = true,
}: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!items.length) return null;

  return (
    <section className="container mx-auto py-12">
      {emitSchema ? <FaqSchema items={items} /> : null}
      <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
        {title}
      </h2>
      <ul className="divide-y divide-brand-100 border border-brand-100 rounded-lg bg-white">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <li key={idx}>
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left px-4 py-4 hover:bg-brand-50"
                aria-expanded={isOpen}
              >
                <span className="font-semibold text-body">{item.question}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-brand-500 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="px-4 pb-4 text-body/80 leading-relaxed">
                  {item.answer}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
