"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { type Member } from "@/lib/schemas/member";
import { MemberCard } from "@/components/member-card";

interface BandPageClientProps {
  members: Member[];
  storyParagraphs: string[];
}

export function BandPageClient({
  members,
  storyParagraphs,
}: BandPageClientProps) {
  const t = useTranslations();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <>
      {/* Band story */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <h2 className="text-3xl font-bold mb-6">{t("Our Story")}</h2>
        <div className="text-lg text-muted-foreground space-y-4">
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </motion.div>

      {/* Members grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {members.map((member, index) => (
          <MemberCard key={member.slug} member={member} index={index} />
        ))}
      </motion.div>

      {/* Call to action */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="text-center mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
      >
        <h3 className="text-2xl font-bold mb-4">
          {t("Experience Our Music Live")}
        </h3>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          {t("The best way to truly understand our music")}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/portfolio/festivals"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            {t("View Live Performances")}
          </Link>
          <Link
            href="/music"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-border font-medium hover:bg-muted transition-colors"
          >
            {t("Listen to Our Music")}
          </Link>
        </div>
      </motion.div>
    </>
  );
}
