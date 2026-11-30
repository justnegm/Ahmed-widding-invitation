"use client";

import { Music, Pause } from "lucide-react";
import { wedding } from "@/config/wedding";

type Props = { playing: boolean; onToggle: () => void };

export function MusicPlayer({ playing, onToggle }: Props) {
  if (!wedding.music.enabled) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? wedding.ui.musicPause : wedding.ui.musicPlay}
      aria-pressed={playing}
      className="fixed left-4 top-4 z-40 flex h-12 w-12 border-2 border-ivory/80 items-center justify-center rounded-full bg-gold-dark text-ivory shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
    >
      {playing && (
        <span aria-hidden="true" className="absolute inset-0 animate-pulse-ring rounded-full bg-gold" />
      )}
      {playing ? (
        <Pause className="relative h-5 w-5" aria-hidden="true" />
      ) : (
        <Music className="relative h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
