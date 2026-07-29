import { z } from "zod";

// eslint-disable-next-line @typescript-eslint/no-unused-vars -- schema is the source of truth for the inferred type below
const SiteSettingsSchema = z.object({
  hero: z.object({
    badgeText: z.string(),
    description: z.string(),
    primaryCta: z.object({
      label: z.string(),
      href: z.string(),
    }),
    secondaryCta: z.object({
      label: z.string(),
      href: z.string(),
    }),
  }),
  promoSections: z.array(
    z.object({
      subtitle: z.string().optional(),
      title: z.string(),
      description: z.string(),
      ctaText: z.string(),
      ctaHref: z.string(),
      mediaUrl: z.string().url().optional(),
      mediaType: z.enum(["image", "video"]).default("video"),
      layout: z.enum(["default", "reverse", "centered"]).default("default"),
    })
  ),
  storyParagraphs: z.array(z.string()),
  contact: z.object({
    email: z.string(),
    phone: z.string(),
    location: z.string(),
  }),
  socials: z.array(
    z.object({
      platform: z.string(),
      url: z.string().url(),
    })
  ),
});

export type SiteSettings = z.infer<typeof SiteSettingsSchema>;
