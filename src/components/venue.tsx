import { MapPin } from "lucide-react";
import { wedding } from "@/config/wedding";
import { Section } from "./section";
import { FallbackImage } from "./fallback-image";

export function Venue() {
  const { venue, ui } = wedding;
  return (
    <Section id="venue" title={ui.venueTitle} eyebrow="The Venue">
      <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-gold/40 bg-cream/60">
        <FallbackImage src={venue.image} alt={ui.venueImageAlt} className="aspect-[16/10] w-full" />
        <div className="px-5 py-6">
          <p className="font-ruqaa text-2xl text-ink">{venue.name}</p>
          <p className="mt-2 text-muted">{venue.address}</p>
        </div>
        <iframe
          src={venue.embedUrl}
          title={ui.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-56 w-full border-0 border-t border-gold/30"
          allowFullScreen
        />
      </div>
      <a
        href={venue.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-dark px-6 py-2.5 text-ivory transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
      >
        <MapPin className="h-5 w-5" aria-hidden="true" />
        {ui.openInMaps}
      </a>
    </Section>
  );
}
