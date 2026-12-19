import { notFound } from "next/navigation";
import JsonLd from "../components/JsonLd";
import { site, websiteId, organizationId } from "../product";
import Link from "next/link";
import { articles, type Article } from "./article-data";
import { formatPublishDate, isArticlePublished } from "./publication";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

function isArticleLinkAvailable(href: string) {
  if (!href.startsWith("/insights/")) return true;
  const destination = articles[href.slice("/insights/".length)];
  return Boolean(destination && isArticlePublished(destination));
}

export default function ArticlePage({ article }: { article: Article }) {
  const publishDate = formatPublishDate(article.publishDate);
  const currentSlug = Object.entries(articles).find(([, candidate]) => candidate === article)?.[0];
  if (!currentSlug || !isArticlePublished(article)) notFound();

  const url = site + "/insights/" + currentSlug;
  const trail = [
    { name: "Home", item: site + "/" },
    { name: "Insights", item: site + "/insights" },
    { name: article.title, item: url },
  ];
  const otherArticles = Object.entries(articles)
    .filter(([slug, candidate]) => {
      const href = `/insights/${slug}`;
      return slug !== currentSlug && isArticlePublished(candidate)
        && !article.sections.some(section => section.link?.href === href)
        && !article.related?.some(item => item.href === href);
    })
    .sort(([, a], [, b]) => new Date(b.publishDate ?? 0).getTime() - new Date(a.publishDate ?? 0).getTime())
    .slice(0, 3);

  const action = typeof article.cta === "object" ? article.cta : {
    heading: "Ready to review your itinerary?",
    text: article.cta ?? "Paste your itinerary without personal details to check for gaps and timing conflicts.",
    label: "Review my itinerary",
  };

  return <main className="article-page">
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
    <SiteHeader />
    <article>
      <div className="article-hero">
        <Link className="back-link" href="/insights">← All insights</Link>
        <p className="eyebrow">{article.category} · {article.readTime}{publishDate ? ` · ${publishDate}` : ""}</p>
        <h1>{article.title}</h1>
        <p className="article-deck">{article.description}</p>
      </div>
      <div className="article-body">
        {article.intro.map((p) => <p className="article-intro" key={p}>{p}</p>)}
        {article.sections.map((section) => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
          {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
          {section.link && isArticleLinkAvailable(section.link.href) && <p><Link className="text-link" href={section.link.href}>{section.link.label}</Link></p>}
        </section>)}
        {article.related && <nav className="related-reading" aria-label="Related reading">
          <h2>Related reading</h2>
          {article.related
            .filter((item) => item.href.replace(/\/$/, "") !== "https://app.touraudit.com")
            .filter((item) => isArticleLinkAvailable(item.href))
            .map((item) => <Link key={item.href} href={item.href}>{item.label} →</Link>)}
        </nav>}
        <section className="more-insights" aria-labelledby="more-insights-heading">
          <div className="more-insights-heading">
            <h2 id="more-insights-heading">More TourAudit insights</h2>
            <Link href="/insights">View all published insights →</Link>
          </div>
          <div className="more-insights-list">
            {otherArticles.map(([slug, candidate]) => <article key={slug}>
              <p>{candidate.category} · {candidate.readTime}</p>
              <h3><Link href={`/insights/${slug}`}>{candidate.title}</Link></h3>
            </article>)}
          </div>
        </section>
        <aside className="article-cta">
          <p className="eyebrow">TourAudit itinerary review</p>
          <h2>{action.heading}</h2>
          <p>{action.text}</p>
          <a className="button" href="https://app.touraudit.com/">{action.label} <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </article>
    <SiteFooter className="article-footer" />
  </main>;
}
