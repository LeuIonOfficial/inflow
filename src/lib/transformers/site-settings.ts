import { type SanitySiteSettings } from "@/lib/sanity/api";
import { type SiteSettings } from "@/lib/schemas/site-settings";
import { DEFAULT_SITE_SETTINGS } from "@/lib/site-settings-defaults";

export function transformSiteSettings(
  raw: SanitySiteSettings | null
): SiteSettings {
  const d = DEFAULT_SITE_SETTINGS;
  if (!raw) return d;

  return {
    hero: {
      badgeText: raw.hero?.badgeText || d.hero.badgeText,
      description: raw.hero?.description || d.hero.description,
      primaryCta: {
        label: raw.hero?.primaryCta?.label || d.hero.primaryCta.label,
        href: raw.hero?.primaryCta?.href || d.hero.primaryCta.href,
      },
      secondaryCta: {
        label: raw.hero?.secondaryCta?.label || d.hero.secondaryCta.label,
        href: raw.hero?.secondaryCta?.href || d.hero.secondaryCta.href,
      },
    },
    promoSections: raw.promoSections?.length
      ? raw.promoSections.map((promo, index) => ({
          subtitle: promo.subtitle ?? d.promoSections[index]?.subtitle,
          title: promo.title || d.promoSections[index]?.title || "",
          description:
            promo.description || d.promoSections[index]?.description || "",
          ctaText: promo.ctaText || d.promoSections[index]?.ctaText || "",
          ctaHref: promo.ctaHref || d.promoSections[index]?.ctaHref || "#",
          mediaUrl: promo.mediaUrl,
          mediaType: promo.mediaType || "video",
          layout: promo.layout || "default",
        }))
      : d.promoSections,
    storyParagraphs: raw.storyParagraphs?.length
      ? raw.storyParagraphs
      : d.storyParagraphs,
    contact: {
      email: raw.contact?.email || d.contact.email,
      phone: raw.contact?.phone || d.contact.phone,
      location: raw.contact?.location || d.contact.location,
    },
    socials: raw.socials?.filter((social) => social.platform && social.url)
      .length
      ? (raw.socials.filter(
          (social) => social.platform && social.url
        ) as SiteSettings["socials"])
      : d.socials,
  };
}
