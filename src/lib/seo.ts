import { Metadata } from "next";
import { type SiteSettings } from "@/lib/schemas/site-settings";

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: "website" | "article" | "music.song" | "music.album" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  section?: string;
  tags?: string[];
}

const defaultMetadata = {
  title: "INFLOW - Rock Band from Moldova",
  description:
    "Join INFLOW, Moldova's premier rock band, on their journey through festivals, albums, and unforgettable live performances. Experience the raw energy that defines our music.",
  keywords: [
    "INFLOW",
    "rock band",
    "Moldova",
    "live music",
    "festivals",
    "concerts",
    "albums",
    "music",
  ],
  image: "/images/og-default.jpg",
  url: "https://inflow.md",
};

export function generateSEO({
  title,
  description,
  keywords = [],
  image,
  url,
  type = "website",
  publishedTime,
  modifiedTime,
  author,
  section,
  tags = [],
}: SEOProps): Metadata {
  const fullTitle =
    title === defaultMetadata.title ? title : `${title} | INFLOW`;
  const fullUrl = url ? `${defaultMetadata.url}${url}` : defaultMetadata.url;
  const imageUrl = image
    ? `${defaultMetadata.url}${image}`
    : `${defaultMetadata.url}${defaultMetadata.image}`;

  const allKeywords = [...defaultMetadata.keywords, ...keywords, ...tags];

  return {
    title: fullTitle,
    description,
    keywords: allKeywords.join(", "),

    openGraph: {
      title: fullTitle,
      description,
      url: fullUrl,
      siteName: "RockBand",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [author] }),
      ...(section && { section }),
      ...(tags.length > 0 && { tags }),
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
      creator: "@rockband",
      site: "@rockband",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    alternates: {
      canonical: fullUrl,
    },
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function generateJSONLD(data: any) {
  return {
    "@context": "https://schema.org",
    ...data,
  };
}

// Common JSON-LD schemas — contact/social fields are sourced from the same
// siteSettings used by the footer and contact page, so they can't drift.
export function buildOrganizationSchema(siteSettings: SiteSettings) {
  return {
    "@type": "MusicGroup",
    name: "INFLOW",
    description:
      "Experience the raw energy and powerful sound of INFLOW, Moldova's premier rock band.",
    url: "https://inflow.md",
    sameAs: siteSettings.socials.map((social) => social.url),
    genre: "Rock",
    foundingDate: "2018",
    foundingLocation: {
      "@type": "Place",
      name: siteSettings.contact.location,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteSettings.contact.phone,
      contactType: "booking",
      email: siteSettings.contact.email,
    },
  };
}
