import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { writings } from "@/data/writings";
import { siteConfig } from "@/data/siteConfig";
import { getArticleJsonLd } from "@/lib/seo";
import { ArticleReader } from "@/components/ArticleReader";

export function generateStaticParams() {
  return writings.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = writings.find((w) => w.slug === slug);
  if (!article) return { title: "লেখা পাওয়া যায়নি" };
  return {
    title: article.title,
    description: article.isInterview
      ? `${article.excerpt} — ${article.author}।`
      : `${article.excerpt} — লেখক: ${article.author}।`,
    alternates: {
      canonical: `/sahitya/${article.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "bn_BD",
      url: `/sahitya/${article.slug}`,
      siteName: siteConfig.fullName,
      title: `${article.title} — ${article.author}`,
      description: article.excerpt,
      section: article.category,
      authors: [article.author],
      tags: [article.category, "সাহিত্য পাতা", siteConfig.name],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} — ${article.author}`,
      description: article.excerpt,
    },
  };
}

export default async function SahityaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = writings.find((w) => w.slug === slug);

  if (!article) {
    notFound();
  }

  const currentIdx = writings.findIndex((w) => w.slug === article.slug);
  const prevArticle = currentIdx > 0 ? writings[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < writings.length - 1
      ? writings[currentIdx + 1]
      : null;

  const related = writings.filter((w) => w.slug !== article.slug).slice(0, 2);
  const jsonLd = getArticleJsonLd(article);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleReader
        article={article}
        related={related}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
    </>
  );
}
