"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { TextAnimate } from "@/components/ui/text-animate";
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text";
import { Button } from "@/components/ui/button";
import { PromoSection } from "@/components/promo-section";
import { type SiteSettings } from "@/lib/schemas/site-settings";

interface HomePageClientProps {
  siteSettings: SiteSettings;
}

// Visual chrome for each promo section, indexed by position — not editorial
// content, so it isn't stored in the CMS alongside `promoSections`.
const PROMO_SECTION_CLASSNAMES = [
  "bg-gradient-to-br h-full from-background to-muted/10",
  "bg-muted/10",
  "bg-gradient-to-t from-muted/20 to-background",
];

export function HomePageClient({ siteSettings }: HomePageClientProps) {
  const t = useTranslations();
  const { hero, promoSections } = siteSettings;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-67px)] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <AnimatedGradientText className="text-sm font-medium uppercase tracking-wider">
              {hero.badgeText}
            </AnimatedGradientText>
          </motion.div>

          <div className="space-y-6 mb-8">
            <TextAnimate
              animation="blurInUp"
              by="word"
              className="text-4xl md:text-6xl lg:text-8xl font-bold leading-tight"
              as="h1"
            >
              {t("INFLOW")}
            </TextAnimate>

            <TextAnimate
              animation="slideUp"
              by="word"
              delay={0.5}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
              as="p"
            >
              {hero.description}
            </TextAnimate>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button asChild size="lg">
              <Link href={hero.primaryCta.href}>
                <Play className="mr-2 h-4 w-4" />
                {hero.primaryCta.label}
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-muted-foreground/30 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </section>

      {promoSections.map((promo, index) => (
        <PromoSection
          key={promo.title}
          subtitle={promo.subtitle}
          title={promo.title}
          description={promo.description}
          ctaText={promo.ctaText}
          ctaHref={promo.ctaHref}
          mediaUrl={promo.mediaUrl}
          mediaType={promo.mediaType}
          layout={promo.layout}
          className={PROMO_SECTION_CLASSNAMES[index]}
        />
      ))}
    </div>
  );
}
