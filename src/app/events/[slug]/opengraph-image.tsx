import { events } from "@/data/events";
import { siteConfig } from "@/data/siteConfig";
import { OG_HEIGHT, OG_WIDTH, renderBanglaOgCard } from "@/lib/ogImage";

export const runtime = "nodejs";
export const alt = `অনুষ্ঠান ও প্রতিযোগিতা — ${siteConfig.fullName}`;
export const size = { width: OG_WIDTH, height: OG_HEIGHT };
export const contentType = "image/png";

export function generateStaticParams() {
  return events.map((ev) => ({ slug: ev.slug }));
}

export default async function EventOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ev = events.find((item) => item.slug === slug);

  const png = await renderBanglaOgCard(
    ev
      ? {
          badge: `${
            ev.status === "upcoming" ? "আসন্ন আয়োজন" : "স্মরণীয় আয়োজন"
          } · ${ev.category}`,
          title: ev.title,
          meta: `${ev.dateBn} (${ev.banglaDate}) · ${ev.venue}`,
          subtitle: ev.summary,
          coverImagePath: ev.image,
          tone: "botanical",
        }
      : {
          badge: "অনুষ্ঠান ও প্রতিযোগিতা",
          title: siteConfig.fullName,
          subtitle: siteConfig.description,
          coverImagePath: siteConfig.heroImagePath,
          tone: "botanical",
        }
  );

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
