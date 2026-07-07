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
  bare?: boolean;
}

export function FAQAccordion({
  title = "Frequently Asked Questions",
  items,
  emitSchema = true,
  bare = false,
}: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  if (!items.length) return null;

  const list = (
    <>
      {emitSchema ? <FaqSchema items={items} /> : null}
      {!bare && title ? (
        <h2 className="font-primary text-2xl sm:text-3xl font-bold text-brand-700 mb-6">
          {title}
        </h2>
      ) : null}
      <ul className="divide-y divide-brand-100 border border-brand-100 rounded-2xl bg-white overflow-hidden">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <li key={idx}>
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-cream transition"
                aria-expanded={isOpen}
              >
                <span className="font-primary font-semibold text-body">{item.question}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-brand-500 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div className="px-5 pb-4 text-body/80 leading-relaxed">
                  {item.answer}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </>
  );

  if (bare) return list;

  return <section className="container mx-auto py-12">{list}</section>;
}
