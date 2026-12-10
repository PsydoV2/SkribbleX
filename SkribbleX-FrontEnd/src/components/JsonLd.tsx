// src/components/JsonLd.tsx
import { jsonLdString } from "@/lib/site";

/** Renders schema.org structured data for search engines and AI answer engines. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
