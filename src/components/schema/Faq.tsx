import { JsonLd } from "./JsonLd";

interface FaqSchemaProps {
  items: { question: string; answer: string }[];
}

export function FaqSchema({ items }: FaqSchemaProps) {
  if (!items.length) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}
