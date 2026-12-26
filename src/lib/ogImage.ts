import fs from "fs";
import path from "path";
import sharp from "sharp";
import { siteConfig } from "@/data/siteConfig";

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

// Pango + Fontconfig (fontfile) সমান্তরাল থ্রেডে রেস কন্ডিশন ও নেটিভ ক্যাশ ত্রুটি এড়াতে নিরাপদ সেটিংস
// Next.js প্রতিটি opengraph-image রাউট বান্ডেল আলাদাভাবে লোড করে, তাই globalThis-এ
// একক প্রসেস-ব্যাপী কিউ ও স্ট্যাটিক ফুটার ক্যাশ ব্যবহার করলে একাধিক রাউট একসাথে রেন্ডার হলেও
// Pango/Fontconfig রেস কন্ডিশন (Windows 0xC0000374) ঘটে না।
sharp.concurrency(1);
sharp.cache(false);

const OG_QUEUE_KEY = Symbol.for("sahitto.ogRenderQueue");
const OG_STATIC_KEY = Symbol.for("sahitto.ogStaticAssets");

interface OgStaticAssets {
  brandTitle: { data: Buffer; info: sharp.OutputInfo };
  brandLocation: { data: Buffer; info: sharp.OutputInfo };
  logoCard: Buffer | null;
}

type GlobalOgStore = typeof globalThis & {
  [OG_QUEUE_KEY]?: Promise<unknown>;
  [OG_STATIC_KEY]?: OgStaticAssets;
};

function enqueueOgRender<T>(task: () => Promise<T>): Promise<T> {
  const store = globalThis as GlobalOgStore;
  const prev = store[OG_QUEUE_KEY] ?? Promise.resolve();
  const next = prev.then(task, task);
  store[OG_QUEUE_KEY] = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function getStaticBrandAssets(
  purnoBoldPath: string,
  kalpurushFontPath: string
): Promise<OgStaticAssets> {
  const store = globalThis as GlobalOgStore;
  if (store[OG_STATIC_KEY]) return store[OG_STATIC_KEY];

  const brandTitle = await sharp({
    text: {
      text: `<span foreground="#1E2421" font_desc="BCC Purno Bold 21">${escapePango(
        siteConfig.name
      )}</span>`,
      fontfile: purnoBoldPath,
      rgba: true,
      dpi: 96,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

  const brandLocation = await sharp({
    text: {
      text: `<span foreground="#59615C" font_desc="Kalpurush 15">${escapePango(
        siteConfig.fullLocation
      )}</span>`,
      fontfile: kalpurushFontPath,
      rgba: true,
      dpi: 96,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

  const logoPath = resolveSafePublicAsset(siteConfig.logoPath);
  let logoCard: Buffer | null = null;
  if (logoPath) {
    const innerLogo = await sharp(logoPath)
      .resize(54, 54, {
        fit: "contain",
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      })
      .png()
      .toBuffer();

    const logoFrameSvg = Buffer.from(`
      <svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="63" height="63" rx="14" fill="#FFFFFF" stroke="#E2D9CE" stroke-width="1.5"/>
      </svg>
    `);

    logoCard = await sharp(logoFrameSvg)
      .composite([{ input: innerLogo, left: 5, top: 5 }])
      .png()
      .toBuffer();
  }

  const assets: OgStaticAssets = { brandTitle, brandLocation, logoCard };
  store[OG_STATIC_KEY] = assets;
  return assets;
}

export interface OgCardOptions {
  badge: string;
  title: string;
  subtitle?: string;
  meta?: string;
  /** public/ ফোল্ডারের আপেক্ষিক পাথ, যেমন: "/assets/generated/lit-kobita.webp" */
  coverImagePath?: string;
  tone?: "accent" | "botanical";
}

function escapePango(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function truncateText(input: string, maxChars: number): string {
  const cleaned = input.replace(/\s+/g, " ").trim();
  const chars = Array.from(cleaned);
  if (chars.length <= maxChars) return cleaned;

  const sliced = chars.slice(0, maxChars - 1).join("");
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary =
    lastSpace > Math.floor(sliced.length * 0.55)
      ? sliced.slice(0, lastSpace)
      : sliced;
  return `${boundary.replace(/[,;—–·।:]+$/u, "").trim()}…`;
}

function resolveSafePublicAsset(relativePath?: string): string | null {
  if (!relativePath) return null;
  const cleaned = relativePath.replace(/^\/+/, "");
  if (!cleaned.startsWith("assets/")) return null;
  const publicDir = path.resolve(process.cwd(), "public");
  const fullPath = path.resolve(publicDir, cleaned);
  if (!fullPath.startsWith(publicDir)) return null;
  if (!fs.existsSync(fullPath)) return null;
  return fullPath;
}

/**
 * HarfBuzz + Pango সমৃদ্ধ sharp ইঞ্জিন দিয়ে ১০০% নির্ভুল বাংলা যুক্তাক্ষরসহ
 * 1200×630 ডাইনামিক ফেসবুক/OpenGraph প্রিভিউ কার্ড (PNG) তৈরি করে।
 */
export function renderBanglaOgCard(
  options: OgCardOptions
): Promise<Buffer> {
  return enqueueOgRender(() => renderBanglaOgCardInternal(options));
}

async function renderBanglaOgCardInternal(
  options: OgCardOptions
): Promise<Buffer> {
  const purnoBoldPath = path.join(
    process.cwd(),
    "src",
    "assets",
    "fonts",
    "BCCPurno-Bold.ttf"
  );
  const kalpurushFontPath = path.join(
    process.cwd(),
    "src",
    "assets",
    "fonts",
    "Kalpurush.ttf"
  );

  const tone = options.tone ?? "accent";
  const badgeBg = tone === "botanical" ? "#EAF2EF" : "#F4ECE6";
  const badgeBorder = tone === "botanical" ? "#C5DDD5" : "#E6CFC7";
  const badgeFg = tone === "botanical" ? "#2D5A4C" : "#8C2D2D";

  const badgeText = truncateText(options.badge, 46);
  const titleText = truncateText(options.title, 96);
  const subtitleText = options.subtitle
    ? truncateText(options.subtitle, 136)
    : "";
  const metaText = options.meta ? truncateText(options.meta, 92) : "";

  // ১. পিল ব্যাজ টেক্সট (Kalpurush)
  const badgeLabel = await sharp({
    text: {
      text: `<span foreground="${badgeFg}" font_desc="Kalpurush 17">${escapePango(
        badgeText
      )}</span>`,
      fontfile: kalpurushFontPath,
      rgba: true,
      dpi: 96,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

  const pillW = Math.min(620, badgeLabel.info.width + 44);
  const pillH = Math.max(40, badgeLabel.info.height + 16);

  // ২. মূল বাংলা শিরোনাম (BCC Purno Bold — দৈর্ঘ্য অনুযায়ী সাইজ সামঞ্জস্য)
  const titleLen = Array.from(titleText).length;
  const titlePt = titleLen > 62 ? 29 : titleLen > 40 ? 33 : 38;
  const titleBlock = await sharp({
    text: {
      text: `<span foreground="#1E2421" font_desc="BCC Purno Bold ${titlePt}">${escapePango(
        titleText
      )}</span>`,
      fontfile: purnoBoldPath,
      width: 635,
      rgba: true,
      dpi: 96,
      spacing: 2,
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

  // ৩. সাবটাইটেল / লেখক ও মেটা তথ্য (Kalpurush)
  const subtitleBlock = subtitleText
    ? await sharp({
        text: {
          text: `<span foreground="#59615C" font_desc="Kalpurush 20">${escapePango(
            subtitleText
          )}</span>`,
          fontfile: kalpurushFontPath,
          width: 630,
          rgba: true,
          dpi: 96,
          spacing: 1,
        },
      })
        .png()
        .toBuffer({ resolveWithObject: true })
    : null;

  const metaBlock = metaText
    ? await sharp({
        text: {
          text: `<span foreground="#8C2D2D" font_desc="Kalpurush 19">${escapePango(
            metaText
          )}</span>`,
          fontfile: kalpurushFontPath,
          width: 630,
          rgba: true,
          dpi: 96,
          spacing: 1,
        },
      })
        .png()
        .toBuffer({ resolveWithObject: true })
    : null;

  // ৪ ও ৫. নিচের ব্র্যান্ড ফুটার ও লোগো ফ্রেম (প্রসেস-ব্যাপী একবার ক্যাশ করা)
  const { brandTitle, brandLocation, logoCard } = await getStaticBrandAssets(
    purnoBoldPath,
    kalpurushFontPath
  );

  // ৬. ডানপাশের কভার / ইভেন্ট ছবি (390×486 রাউন্ডেড কার্ড)
  const coverPath =
    resolveSafePublicAsset(options.coverImagePath) ||
    resolveSafePublicAsset(siteConfig.heroImagePath);

  const coverW = 396;
  const coverH = 492;
  let coverCard: Buffer | null = null;
  if (coverPath) {
    const maskSvg = Buffer.from(`
      <svg width="${coverW}" height="${coverH}" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="${coverW}" height="${coverH}" rx="20" fill="#FFFFFF"/>
      </svg>
    `);

    const roundedImg = await sharp(coverPath)
      .resize(coverW, coverH, { fit: "cover", position: "attention" })
      .ensureAlpha()
      .composite([{ input: maskSvg, blend: "dest-in" }])
      .png()
      .toBuffer();

    const coverFrameSvg = Buffer.from(`
      <svg width="${coverW + 16}" height="${coverH + 16}" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="${coverW + 14}" height="${coverH + 14}" rx="24" fill="#FFFFFF" stroke="#E5DDD2" stroke-width="2"/>
      </svg>
    `);

    coverCard = await sharp(coverFrameSvg)
      .composite([{ input: roundedImg, left: 8, top: 8 }])
      .png()
      .toBuffer();
  }

  // ৭. মূল এডিটোরিয়াল ব্যাকগ্রাউন্ড ও পিল + আল্পনা SVG
  const leftX = 64;
  const pillTop = 58;
  const titleTop = pillTop + pillH + 26;
  const afterTitleY = titleTop + Math.min(titleBlock.info.height, 220) + 20;

  const baseSvg = Buffer.from(`
    <svg width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="paperGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FAF8F5"/>
          <stop offset="100%" stop-color="#F5EFE7"/>
        </linearGradient>
      </defs>

      <!-- কাগজের মূল ক্যানভাস -->
      <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#paperGrad)"/>

      <!-- উপরের মৃৎশিল্প লাল ও সবুজ সূক্ষ্ম স্ট্রিপ -->
      <rect x="0" y="0" width="${OG_WIDTH}" height="8" fill="#8C2D2D"/>
      <rect x="0" y="8" width="320" height="3" fill="#2D5A4C"/>

      <!-- সূক্ষ্ম ভেতরের সম্পাদকীয় বর্ডার -->
      <rect x="24" y="26" width="${OG_WIDTH - 48}" height="${OG_HEIGHT - 50}" rx="20" fill="none" stroke="#E5DDD2" stroke-width="1.5"/>

      <!-- বাম নিচে সূক্ষ্ম বাঙালি আল্পনা অলংকরণ -->
      <g opacity="0.22" stroke="#8C2D2D" fill="none" stroke-width="1.4">
        <path d="M64 494 L695 494" stroke="#DDD2C4" stroke-width="1.5"/>
        <path d="M680 486 C685 491 691 493 696 494 C691 495 685 497 680 502 C675 497 669 495 664 494 C669 493 675 491 680 486 Z" fill="#8C2D2D" fill-opacity="0.25"/>
      </g>

      <!-- বিভাগ পিল -->
      <rect x="${leftX}" y="${pillTop}" width="${pillW}" height="${pillH}" rx="${Math.round(
        pillH / 2
      )}" fill="${badgeBg}" stroke="${badgeBorder}" stroke-width="1.2"/>
      <circle cx="${leftX + 18}" cy="${pillTop + Math.round(pillH / 2)}" r="4" fill="${badgeFg}"/>
    </svg>
  `);

  const layers: sharp.OverlayOptions[] = [];

  // ব্যাজ টেক্সট
  layers.push({
    input: badgeLabel.data,
    left: leftX + 29,
    top: pillTop + Math.round((pillH - badgeLabel.info.height) / 2) - 1,
  });

  // মূল শিরোনাম (অতিরিক্ত লম্বা হলে নিরাপদ ক্লিপ)
  const titleInput =
    titleBlock.info.height > 225
      ? await sharp(titleBlock.data)
          .extract({
            left: 0,
            top: 0,
            width: titleBlock.info.width,
            height: 225,
          })
          .png()
          .toBuffer()
      : titleBlock.data;

  layers.push({
    input: titleInput,
    left: leftX,
    top: titleTop,
  });

  // মেটা লাইন (যেমন: লেখক বা তারিখ/স্থান)
  let nextY = afterTitleY;
  if (metaBlock && nextY + metaBlock.info.height < 476) {
    layers.push({
      input: metaBlock.data,
      left: leftX,
      top: nextY,
    });
    nextY += metaBlock.info.height + 12;
  }

  // সংক্ষিপ্ত বিবরণ (যদি জায়গা থাকে)
  if (subtitleBlock && nextY < 458) {
    const availH = 472 - nextY;
    const subInput =
      subtitleBlock.info.height > availH
        ? await sharp(subtitleBlock.data)
            .extract({
              left: 0,
              top: 0,
              width: subtitleBlock.info.width,
              height: Math.max(28, availH),
            })
            .png()
            .toBuffer()
        : subtitleBlock.data;
    layers.push({
      input: subInput,
      left: leftX,
      top: nextY,
    });
  }

  // নিচের ব্র্যান্ডিং (লোগো + সাহিত্য মঞ্চ + শিবগঞ্জ, চাঁপাইনবাবগঞ্জ)
  const footerTop = 514;
  if (logoCard) {
    layers.push({
      input: logoCard,
      left: leftX,
      top: footerTop,
    });
  }
  layers.push({
    input: brandTitle.data,
    left: leftX + 80,
    top: footerTop + 4,
  });
  layers.push({
    input: brandLocation.data,
    left: leftX + 80,
    top: footerTop + 36,
  });

  // ডানপাশের কভার কার্ড
  if (coverCard) {
    layers.push({
      input: coverCard,
      left: 740,
      top: 61,
    });
  }

  return sharp(baseSvg).composite(layers).png({ compressionLevel: 8 }).toBuffer();
}
