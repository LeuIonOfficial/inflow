"use client";

import * as React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  Music,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type SiteSettings } from "@/lib/schemas/site-settings";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Facebook,
  Twitter,
  Instagram,
  YouTube: Youtube,
};

interface FooterProps {
  contact: SiteSettings["contact"];
  socials: SiteSettings["socials"];
}

export function Footer({ contact, socials }: FooterProps) {
  const t = useTranslations();
  const [email, setEmail] = React.useState("");
  const [isSubscribing, setIsSubscribing] = React.useState(false);

  const quickLinks = [
    { name: t("Band"), href: "/band" },
    { name: t("Festivals"), href: "/portfolio/festivals" },
    { name: t("Music"), href: "/music" },
    { name: t("Contact"), href: "/contact" },
  ];

  const legalLinks = [
    { name: t("Privacy Policy"), href: "/privacy" },
    { name: t("Terms of Service"), href: "/terms" },
  ];

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Reset form
    setEmail("");
    setIsSubscribing(false);

    // Show success message (you can implement toast notifications here)
    console.log("Newsletter subscription:", email);
  };

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Music className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-gradient">INFLOW</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-md">
              {t("Moldovas premier rock band Join us on our journey")}
            </p>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-semibold mb-3">{t("Follow Us")}</h4>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex space-x-2"
              >
                <Input
                  type="email"
                  placeholder={t("Your Email")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button
                  type="submit"
                  disabled={isSubscribing}
                  className="shrink-0"
                >
                  {isSubscribing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="h-4 w-4 border-2 border-current border-t-transparent rounded-full"
                    />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("Music")}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-sm font-semibold mb-4">{t("Contact")}</h4>
            <div className="flex space-x-2 mb-4">
              {socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.platform];
                if (!Icon) return null;
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 w-9 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                    aria-label={social.platform}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>{contact.email}</p>
              <p>{contact.phone}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
          <div
            className="text-sm text-muted-foreground mb-4 md:mb-0"
            suppressHydrationWarning
          >
            © {new Date().getFullYear()} INFLOW. All rights reserved.
          </div>
          <div className="flex space-x-4">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
