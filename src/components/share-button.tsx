"use client";

import { Share2 } from "lucide-react";
import { wedding } from "@/config/wedding";

/** Native share sheet on phones; falls back to WhatsApp elsewhere. */
export function ShareButton() {
  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    const data = { title: wedding.seo.title, text: wedding.ui.shareText, url };
    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (err) {
        if ((err as DOMException).name === "AbortError") return; // user closed the sheet
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${data.text}\n${url}`)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={share}
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-dark px-7 py-3 text-lg text-ivory shadow-md transition-colors hover:bg-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
    >
      <Share2 className="h-5 w-5" aria-hidden="true" />
      {wedding.ui.share}
    </button>
  );
}
