import { writings } from "@/data/writings";
import { siteConfig } from "@/data/siteConfig";
import { OG_HEIGHT, OG_WIDTH, renderBanglaOgCard } from "@/lib/ogImage";

export const runtime = "nodejs";
export const alt = `সাহিত্য পাতা — ${siteConfig.fullName}`;
export const size = { width: OG_WIDTH, height: OG_HEIGHT };
export const contentType = "image/png";

export function generateStaticParams() {
  return writings.map((w) => ({ slug: w.slug }));
}

export default async function WritingOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = writings.find((w) => w.slug === slug);

  const png = await renderBanglaOgCard(
    article
      ? {
          badge: `সাহিত্য পাতা · ${article.category}`,
          title: article.title,
          meta: article.isInterview
            ? `${article.author} · পাঠকাল: ${article.readingTime}`
            : `লেখক: ${article.author} · পাঠকাল: ${article.readingTime}`,
          subtitle: article.excerpt,
          coverImagePath: article.ogCoverImage ?? article.coverImage,
          tone: article.isInterview ? "botanical" : "accent",
        }
      : {
          badge: "সাহিত্য পাতা",
          title: siteConfig.fullName,
          subtitle: siteConfig.description,
          coverImagePath: "/assets/generated/lit-kobita.webp",
          tone: "accent",
        }
  );

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
