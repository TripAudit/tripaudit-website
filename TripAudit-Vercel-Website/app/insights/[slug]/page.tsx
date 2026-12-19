import JsonLd from "../../components/JsonLd";
import { site, websiteId, organizationId } from "../../product";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "../ArticlePage";
import { articles } from "../article-data";
import { isArticlePublished } from "../publication";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article || !isArticlePublished(article)) return {};
  const url = `/insights/${slug}`;
  return {
    title: article.seoTitle,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.seoTitle,
      description: article.description,
      url,
      publishedTime: article.publishDate,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = articles[slug];
  if (!article || !isArticlePublished(article)) notFound();
  const url = site + "/insights/" + slug;
  const trail = [
    { name: "Home", item: site + "/" },
    { name: "Insights", item: site + "/insights" },
    { name: article.title, item: url },
  ];
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": url + "#article",
          url,
          mainEntityOfPage: url,
          isPartOf: { "@id": websiteId },
          publisher: { "@id": organizationId },
          headline: article.title,
          description: article.description,
          articleSection: article.category,
          datePublished: article.publishDate,
          inLanguage: "en",
        },
        {
          "@type": "BreadcrumbList",
          "@id": url + "#breadcrumbs",
          itemListElement: trail.map((entry, index) => ({
            "@type": "ListItem", position: index + 1, ...entry,
          })),
        },
      ],
    }} />
    <ArticlePage article={article} />
  </>;
}
