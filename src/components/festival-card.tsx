"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Play, ExternalLink } from "lucide-react";
import Link from "next/link";

import { Festival } from "@/lib/schemas/festival";
import {
  festivalStatusLabels,
  festivalStatusStyles,
} from "@/lib/festival-status";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EnhancedImage } from "@/components/enhanced-image";

interface FestivalCardProps {
  festival: Festival;
  index?: number;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

function descriptionPreview(descriptionMD: string) {
  const firstLine = descriptionMD.split("\n")[0].trim();
  if (!firstLine) return null;
  return firstLine.length > 120
    ? `${firstLine.substring(0, 120)}...`
    : firstLine;
}

function getPrimaryImage(festival: Festival) {
  const firstPhoto = festival.photos[0];
  if (!firstPhoto) return festival.videos[0]?.thumbnail;
  return typeof firstPhoto === "string" ? firstPhoto : firstPhoto.url;
}

function FestivalCardImage({ festival }: { festival: Festival }) {
  const primaryImage = getPrimaryImage(festival);
  if (!primaryImage) return null;

  return (
    <div className="relative aspect-[16/10] overflow-hidden">
      <EnhancedImage
        src={primaryImage}
        alt={festival.name}
        className="w-full h-full object-cover"
        aspectRatio="auto"
      />

      {/* Status Badge */}
      <div className="absolute top-4 left-4">
        <Badge className={`${festivalStatusStyles[festival.status]} border`}>
          {festivalStatusLabels[festival.status]}
        </Badge>
      </div>

      {/* Video indicator */}
      {festival.videos.length > 0 && (
        <div className="absolute bottom-4 right-4 h-9 w-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <Play className="h-4 w-4 text-white ml-0.5" />
        </div>
      )}
    </div>
  );
}

export function FestivalCard({ festival, index = 0 }: FestivalCardProps) {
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
  };

  const preview = descriptionPreview(festival.descriptionMD);

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Card className="overflow-hidden cursor-pointer h-full transition-shadow hover:shadow-md">
        <FestivalCardImage festival={festival} />

        <CardHeader className="pb-3">
          <div className="space-y-2">
            <h3 className="text-xl font-bold line-clamp-2">{festival.name}</h3>

            {/* Date and Location */}
            <div className="space-y-1">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                {formatDate(festival.date)}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                {festival.location.city}, {festival.location.country}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <div className="space-y-4">
            {/* Venue and Stage */}
            <div className="space-y-1">
              <p className="text-sm font-medium">{festival.location.venue}</p>
              {festival.stage && (
                <p className="text-xs text-muted-foreground">
                  {festival.stage}
                </p>
              )}
            </div>

            {/* Description Preview */}
            {preview && (
              <p className="text-sm text-muted-foreground line-clamp-3">
                {preview}
              </p>
            )}

            {/* Stats */}
            {(festival.photos.length > 0 ||
              festival.videos.length > 0 ||
              festival.setlist.length > 0) && (
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {festival.photos.length > 0 && (
                  <span>{festival.photos.length} Photos</span>
                )}
                {festival.videos.length > 0 && (
                  <span>{festival.videos.length} Videos</span>
                )}
                {festival.setlist.length > 0 && (
                  <span>{festival.setlist.length} Songs</span>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-2">
              <Button asChild variant="default" className="flex-1">
                <Link href={`/portfolio/festivals/${festival.slug}`}>
                  View Details
                </Link>
              </Button>

              {festival.ticketUrl && festival.status === "upcoming" && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={festival.ticketUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
