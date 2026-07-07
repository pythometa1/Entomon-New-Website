import { SITE } from "@/data/site";
import { JsonLd } from "./JsonLd";

interface ArticleSchemaProps {
  title: string;
  description: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  author?: string;
}

export function ArticleSchema({
  title,
  description,
  slug,
  datePublished,
  dateModified,
  image,
  author = SITE.legalName,
}: ArticleSchemaProps) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        image: image ? [image] : [`${SITE.url}/images/Navbar/logo-mark.png`],
        author: { "@type": "Organization", name: author },
        publisher: {
          "@type": "Organization",
          name: SITE.legalName,
          logo: {
            "@type": "ImageObject",
            url: `${SITE.url}/images/Navbar/logo-mark.png`,
          },
        },
        datePublished,
        dateModified: dateModified ?? datePublished,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE.url}/blog/${slug}`,
        },
      }}
    />
  );
}
