import { NextRequest } from "next/server";
import { siteConfig } from "@/data/siteConfig";
import { renderBanglaOgCard } from "@/lib/ogImage";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const badge = searchParams.get("badge") || siteConfig.shortLocation;
  const title = searchParams.get("title") || siteConfig.fullName;
  const subtitle = searchParams.get("subtitle") || siteConfig.description;
  const meta = searchParams.get("meta") || undefined;
  const image = searchParams.get("image") || siteConfig.heroImagePath;
  const toneParam = searchParams.get("tone");
  const tone = toneParam === "botanical" ? "botanical" : "accent";

  const png = await renderBanglaOgCard({
    badge,
    title,
    subtitle,
    meta,
    coverImagePath: image,
    tone,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control":
        "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
