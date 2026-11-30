"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

type Props = { src: string; alt: string; className?: string };

/** Plain <img> (static export) with a soft cream placeholder if the file is missing. */
export function FallbackImage({ src, alt, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`flex items-center justify-center bg-cream text-gold ${className}`}>
        <ImageIcon className="h-8 w-8 opacity-60" aria-hidden="true" />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`object-cover ${className}`} />
  );
}
