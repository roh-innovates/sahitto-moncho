import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { writings } from "@/data/writings";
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
    description: article.excerpt,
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

  const related = writings.filter((w) => w.slug !== article.slug).slice(0, 2);

  return <ArticleReader article={article} related={related} />;
}
