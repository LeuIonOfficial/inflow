"use client";

import { motion, Variants } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { Member } from "@/lib/schemas/member";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnhancedImage } from "@/components/enhanced-image";

interface MemberCardProps {
  member: Member;
  index?: number;
}

function bioPreview(bioMD: string) {
  const firstLine = bioMD.split("\n")[0].trim();
  if (!firstLine) return null;
  return firstLine.length > 120
    ? `${firstLine.substring(0, 120)}...`
    : firstLine;
}

export function MemberCard({ member, index = 0 }: MemberCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
      },
    },
  } as Variants;

  const preview = bioPreview(member.bioMD);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Card className="overflow-hidden h-full transition-shadow hover:shadow-md">
        <div className="relative aspect-[4/5] overflow-hidden">
          <EnhancedImage
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover"
            aspectRatio="auto"
          />
        </div>

        <CardContent className="pt-0 flex flex-col h-full">
          {/* Title and role */}
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold">{member.name}</h3>
            <p className="text-muted-foreground">{member.role}</p>
          </div>

          {/* Content area */}
          <div className="space-y-3 flex-1">
            {/* Instruments */}
            {member.instruments && member.instruments.length > 0 && (
              <div className="flex flex-wrap gap-1 justify-center">
                {member.instruments.map((instrument) => (
                  <Badge
                    key={instrument}
                    variant="secondary"
                    className="text-xs"
                  >
                    {instrument}
                  </Badge>
                ))}
              </div>
            )}

            {/* Join year */}
            {member.joinedYear && (
              <p className="text-sm text-muted-foreground text-center">
                Joined {member.joinedYear}
              </p>
            )}

            {/* Bio preview */}
            {preview && (
              <p className="text-sm text-muted-foreground line-clamp-3 text-center">
                {preview}
              </p>
            )}

            {/* Social links */}
            {member.socials.length > 0 && (
              <div className="flex justify-center gap-2 pt-1">
                {member.socials.map((social) => (
                  <Button
                    key={social.platform}
                    variant="ghost"
                    size="icon"
                    asChild
                    className="h-8 w-8 text-muted-foreground"
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span className="sr-only">{social.platform}</span>
                    </a>
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Button at bottom */}
          <div className="mt-auto pt-4">
            <Button asChild variant="default" className="w-full">
              <Link href={`/band/${member.slug}`}>Learn More</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
