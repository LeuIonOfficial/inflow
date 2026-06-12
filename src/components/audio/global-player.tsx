"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  List,
} from "lucide-react";
import { EnhancedImage } from "@/components/enhanced-image";

import { useAudio } from "./audio-context";
import type { Track } from "@/lib/schemas/track";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Format time helper
function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

// Keyboard shortcuts: Space toggles playback, Cmd/Ctrl+Arrows control
// navigation and volume
function usePlayerKeyboardShortcuts({
  toggle,
  next,
  previous,
  volume,
  setVolume,
}: {
  toggle: () => void;
  next: () => void;
  previous: () => void;
  volume: number;
  setVolume: (volume: number) => void;
}) {
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Only handle if no input is focused
      const focusedTag = document.activeElement?.tagName;
      if (focusedTag === "INPUT" || focusedTag === "TEXTAREA") {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        toggle();
        return;
      }

      if (!e.metaKey && !e.ctrlKey) {
        return;
      }

      const modifierActions: Record<string, () => void> = {
        ArrowRight: next,
        ArrowLeft: previous,
        ArrowUp: () => setVolume(Math.min(1, volume + 0.1)),
        ArrowDown: () => setVolume(Math.max(0, volume - 0.1)),
      };

      const action = modifierActions[e.code];
      if (action) {
        e.preventDefault();
        action();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [toggle, next, previous, volume, setVolume]);
}

function TrackCover({ track, className }: { track: Track; className: string }) {
  if (!track.cover) return null;

  return (
    <div className={cn("relative rounded-md overflow-hidden", className)}>
      <EnhancedImage
        src={track.cover}
        alt={track.title}
        className="w-full h-full object-cover"
        aspectRatio="1/1"
        showHoverEffect={false}
      />
    </div>
  );
}

function PlayPauseButton({
  isLoading,
  isPlaying,
  iconClassName,
  spinnerClassName,
  ...buttonProps
}: React.ComponentProps<typeof Button> & {
  isLoading: boolean;
  isPlaying: boolean;
  iconClassName: string;
  spinnerClassName: string;
}) {
  return (
    <Button disabled={isLoading} {...buttonProps}>
      {isLoading ? (
        <div
          className={cn(
            "border-2 border-current border-t-transparent rounded-full animate-spin",
            spinnerClassName
          )}
        />
      ) : isPlaying ? (
        <Pause className={iconClassName} />
      ) : (
        <Play className={cn("ml-0.5", iconClassName)} />
      )}
    </Button>
  );
}

function VolumeControl({
  isMuted,
  volume,
  onToggleMute,
  onVolumeChange,
  sliderClassName,
}: {
  isMuted: boolean;
  volume: number;
  onToggleMute: () => void;
  onVolumeChange: (value: number[]) => void;
  sliderClassName: string;
}) {
  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggleMute}
        className="h-8 w-8 p-0"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </Button>
      <div className={sliderClassName}>
        <Slider
          value={[isMuted ? 0 : volume]}
          max={1}
          step={0.01}
          onValueChange={onVolumeChange}
          className="w-full"
        />
      </div>
    </div>
  );
}

function QueueSheet({ queue }: { queue: Track[] }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="relative h-8 w-8 p-0">
          <List className="h-4 w-4" />
          {queue.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
              {queue.length}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <div className="space-y-4 p-5">
          <h3 className="font-semibold">Queue</h3>
          {queue.length === 0 ? (
            <p className="text-muted-foreground">No tracks in queue</p>
          ) : (
            <div className="space-y-2">
              {queue.map((track, index) => (
                <div
                  key={`${track.id}-${index}`}
                  className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted"
                >
                  <TrackCover track={track} className="w-8 h-8" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">
                      {track.title}
                    </p>
                    {track.album && (
                      <p className="text-xs text-muted-foreground truncate">
                        {track.album}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function GlobalAudioPlayer() {
  const {
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    isLoading,
    queue,
    toggle,
    stop,
    next,
    previous,
    setVolume,
  } = useAudio();

  const [isMuted, setIsMuted] = useState(false);
  const [previousVolume, setPreviousVolume] = useState(volume);

  usePlayerKeyboardShortcuts({ toggle, next, previous, volume, setVolume });

  // Progress percentage
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Handle volume mute/unmute
  const toggleMute = () => {
    if (isMuted) {
      setVolume(previousVolume);
      setIsMuted(false);
    } else {
      setPreviousVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  // Handle volume change
  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
  };

  // Don't render if no current track
  if (!currentTrack) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border"
      >
        {/* Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-muted">
          <motion.div
            className="h-full bg-primary"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Mini player */}
        <div className="px-4 py-3">
          <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
            {/* Track info */}
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <TrackCover
                track={currentTrack}
                className="w-12 h-12 flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-medium text-sm truncate">
                  {currentTrack.title}
                </h4>
                {currentTrack.album && (
                  <p className="text-xs text-muted-foreground truncate">
                    {currentTrack.album}
                  </p>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={previous}
                className="h-8 w-8 p-0 hidden sm:inline-flex"
              >
                <SkipBack className="h-4 w-4" />
              </Button>

              <PlayPauseButton
                variant="ghost"
                size="sm"
                onClick={toggle}
                isLoading={isLoading}
                isPlaying={isPlaying}
                className="h-10 w-10 p-0"
                iconClassName="h-5 w-5"
                spinnerClassName="h-4 w-4"
              />

              <Button
                variant="ghost"
                size="sm"
                onClick={next}
                className="h-8 w-8 p-0 hidden sm:inline-flex"
              >
                <SkipForward className="h-4 w-4" />
              </Button>
            </div>

            {/* Volume, time, queue, close */}
            <div className="flex items-center space-x-2 flex-1 justify-end">
              {/* Volume control - hidden on mobile */}
              <div className="hidden md:block">
                <VolumeControl
                  isMuted={isMuted}
                  volume={volume}
                  onToggleMute={toggleMute}
                  onVolumeChange={handleVolumeChange}
                  sliderClassName="w-20"
                />
              </div>

              {/* Time display */}
              <div className="text-xs text-muted-foreground hidden sm:block">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>

              {/* Queue and Close buttons */}
              <QueueSheet queue={queue} />

              <Button
                variant="ghost"
                size="sm"
                onClick={stop}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
