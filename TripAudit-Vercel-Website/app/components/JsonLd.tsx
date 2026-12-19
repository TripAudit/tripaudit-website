export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  // An article title can contain markup, including a closing script tag.
  const html = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: html }} />;
}
