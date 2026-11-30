import { wedding } from "@/config/wedding";
import { Divider } from "./ornaments/divider";
import { ShareButton } from "./share-button";

export function Footer() {
  return (
    <footer className="px-6 pb-24 pt-8 text-center">
      <Divider className="mx-auto mb-6 h-5 w-40 text-gold" />
      <p className="font-ruqaa text-2xl text-ink">{wedding.ui.footer}</p>
      <p dir="ltr" className="latin-caps mt-4 text-xs text-gold-text">
        {wedding.groom.en} &amp; {wedding.bride.en}
      </p>
      <ShareButton />
    </footer>
  );
}
