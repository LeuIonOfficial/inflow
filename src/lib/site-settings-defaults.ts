import { type SiteSettings } from "@/lib/schemas/site-settings";

// Fallback content used until the "Site Settings" document is filled in via
// Sanity Studio. Mirrors the copy this app shipped with before the CMS
// migration, so behavior is unchanged until an editor overrides a field.
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  hero: {
    badgeText: "🎸 New Single Out Now",
    description:
      "Moldova's premier rock band. Join us on our journey through festivals, albums, and unforgettable live performances that define modern rock music.",
    primaryCta: {
      label: 'Listen to "Thunder Road"',
      href: "/music",
    },
    secondaryCta: {
      label: "View Live Performances",
      href: "/portfolio/festivals",
    },
  },
  promoSections: [
    {
      subtitle: "Latest Single",
      title: "Thunder Road",
      description:
        "Our most powerful track yet - a thunderous journey through raw emotion and electrifying sound. Experience the energy that's been captivating audiences worldwide.",
      ctaText: "Listen Now",
      ctaHref: "/music",
      mediaUrl:
        "https://www.youtube.com/watch?v=V6rjNE8A8N8&list=RDV6rjNE8A8N8&start_radio=1",
      mediaType: "video",
      layout: "default",
    },
    {
      subtitle: "Live Performances",
      title: "See Us Live",
      description:
        "Nothing compares to the raw energy of our live performances. Join thousands of fans as we bring our music to life on stage across the world's biggest festivals.",
      ctaText: "View All Shows",
      ctaHref: "/portfolio/festivals",
      mediaUrl: "https://www.youtube.com/shorts/pvkXQfkxPOQ",
      mediaType: "video",
      layout: "reverse",
    },
    {
      subtitle: "Meet the Band",
      title: "The Artists Behind the Music",
      description:
        "Get to know the talented musicians who pour their hearts and souls into every performance. From our lead guitarist's blazing solos to our drummer's thunderous beats.",
      ctaText: "Meet the Band",
      ctaHref: "/band",
      mediaUrl: "https://www.youtube.com/shorts/HzQ8ElzvBdA",
      mediaType: "video",
      layout: "centered",
    },
  ],
  storyParagraphs: [
    "INFLOW was formed in 2018 when four passionate musicians in Chișinău came together with a shared vision: to create music that moves people both emotionally and physically. What started as jam sessions has evolved into a powerhouse rock act that commands stages across the region.",
    "Our sound blends classic rock foundations with modern production techniques, creating anthems that resonate with both longtime rock fans and new generations discovering the genre. Each member brings their unique background and influences, resulting in a rich, layered sound that's distinctly our own.",
    "From intimate club shows to major festival headlining slots, we've built our reputation on delivering high-energy performances that leave audiences wanting more. Our chemistry on stage reflects the deep musical connection we've developed over years of creating and performing together.",
  ],
  contact: {
    email: "booking@inflow.md",
    phone: "+373 22 123 456",
    location: "Chișinău, Moldova",
  },
  socials: [
    { platform: "Facebook", url: "https://facebook.com/inflow.band" },
    { platform: "Twitter", url: "https://twitter.com/inflow_band" },
    { platform: "Instagram", url: "https://instagram.com/inflow.band" },
    { platform: "YouTube", url: "https://youtube.com/inflow.band" },
  ],
};
