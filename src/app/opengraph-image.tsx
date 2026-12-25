import { siteConfig } from "@/data/siteConfig";
import { OG_HEIGHT, OG_WIDTH, renderBanglaOgCard } from "@/lib/ogImage";

export const runtime = "nodejs";
export const alt = `${siteConfig.fullName} — ${siteConfig.motto}`;
export const size = { width: OG_WIDTH, height: OG_HEIGHT };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const png = await renderBanglaOgCard({
    badge: `প্রতিষ্ঠিত ${siteConfig.foundedYear} · ${siteConfig.shortLocation}`,
    title: `${siteConfig.name} — ${siteConfig.motto}`,
    meta: "কবিতা · পাঠচক্র · প্রতিযোগিতা · আঞ্চলিক ভাষা ও গম্ভীরা ঐতিহ্য",
    subtitle: siteConfig.description,
    coverImagePath: siteConfig.heroImagePath,
    tone: "accent",
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=604800",
    },
  });
}
