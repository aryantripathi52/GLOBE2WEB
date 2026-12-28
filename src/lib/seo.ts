import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export function getSiteUrl(): string {
  const raw = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    SITE_CONFIG.url ||
    "https://www.glode2web.xyz"
  ).trim();
  const normalized = raw.replace(/\/+$/, "");
  if (normalized.startsWith("http://") && !normalized.includes("localhost")) {
    return normalized.replace(/^http:\/\//, "https://");
  }
  return normalized;
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return cleanPath === "/" ? `${base}/` : `${base}${cleanPath}`;
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  image = "/opengraph-image",
  imageAlt = "Glode2Web — Glow + Code Web Design & Engineering Studio",
  imageWidth = 1200,
  imageHeight = 630,
}: PageMetaOptions): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fullUrl = absoluteUrl(canonical);
  const fullImage = image.startsWith("https://") ? image : absoluteUrl(image);
  const twitterImage = image.startsWith("https://")
    ? image
    : image === "/opengraph-image"
      ? absoluteUrl("/twitter-image")
      : fullImage;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type,
      locale: "en_US",
      url: fullUrl,
      siteName: SITE_CONFIG.brand,
      title,
      description,
      images: [
        {
          url: fullImage,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: twitterImage, alt: imageAlt }],
    },
  };
}

export function buildBreadcrumbSchema(
  items: readonly { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SITE_CONFIG.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
