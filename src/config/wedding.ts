export type WeddingConfig = {
  siteUrl: string;
  groom: { ar: string; en: string };
  bride: { ar: string; en: string };
  dateISO: string;
  endISO: string;
  dateDisplayAr: string;
  timeDisplayAr: string;
  heroImage: string;
  verseFrameImage: string;
  opening: { bismillah: string; ar: string; en: string; ref: string; refEn: string };
  welcome: { eyebrow: string; title: string; paragraphs: readonly string[] };
  families: {
    title: string;
    subtitle: string;
    groomFather: string;
    brideFather: string;
    note: string;
  };
  venue: {
    name: string;
    address: string;
    mapsUrl: string;
    embedUrl: string;
    image: string;
  };
  photos: readonly string[];
  music: { src: string; enabled: boolean };
  seo: { title: string; description: string; ogImage: string };
  ui: {
    introCta: string;
    introHint: string;
    countdownTitle: string;
    countdownLabels: { days: string; hours: string; minutes: string; seconds: string };
    countdownDone: string;
    saveTheDateTitle: string;
    groomFatherLabel: string;
    brideFatherLabel: string;
    venueTitle: string;
    openInMaps: string;
    footer: string;
    musicPlay: string;
    musicPause: string;
    photoAlt: string;
    venueImageAlt: string;
    mapTitle: string;
    share: string;
    shareText: string;
  };
};

export const wedding = {
  // On Vercel this fills in automatically from the production domain.
  // Set it by hand only if you use a custom domain, e.g. "https://ahmed-engy.com".
  siteUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  groom: { ar: "أحمد", en: "Ahmed" },
  bride: { ar: "إنجي", en: "Engy" },
  dateISO: "2026-12-09T15:30:00+02:00", // Africa/Cairo
  endISO: "2026-12-09T18:00:00+02:00",
  dateDisplayAr: "الأربعاء ⁦9 / 12 / 2026⁩",
  timeDisplayAr: "من 3:30 عصرًا حتى 6:00 مساءً",
  heroImage: "/images/hero-swans.webp",
  verseFrameImage: "/images/talk.webp",
  opening: {
    bismillah: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    ar: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    en: "And among His signs is that He created for you mates from among yourselves, that you may find tranquility in them, and He placed between you affection and mercy. Indeed in that are signs for a people who reflect.",
    ref: "سورة الروم - 21",
    refEn: "Surah Ar-Rum — 30:21",
  },
  welcome: {
    eyebrow: "Our Wedding",
    title: "بداية أجمل حكاية 🤍",
    paragraphs: [
      "وهذه ليلتنا التي تملؤها السعادة والدفء، نتمنى أن تزينها وجوهكم وتكتمل فرحتنا بحضوركم،",
      "لنلتقي على الفرح، ونشهد بداية عمر جديد، تحيطه المحبة وتباركه دعوات من نُحب",
    ],
  },
  families: {
    title: "بمباركة أهلهما الكرام",
    subtitle: "عائلات عبد الوهاب وعائلات عيد",
    groomFather: "نادي عبد الوهاب",
    brideFather: "وائل عيد",
    note: "بقلوب مفعمة بالفرح والامتنان، يتشرف الأهل بدعوتكم للمشاركة في هذه الليلة المباركة",
  },
  venue: {
    name: "قاعة نايل فلوري Nile Flori",
    address: "المرسى النهري الخالد، ١٧ كورنيش النيل، المعادي، القاهرة",
    mapsUrl: "https://www.google.com/maps?q=Nile+Flori,+17+Nile+Corniche,+Maadi,+Cairo&ftid=0x14583900219abd93:0xdd91546d53964d3b",
    embedUrl: "https://www.google.com/maps?q=Nile+Flori,+17+Nile+Corniche,+Maadi,+Cairo&output=embed&hl=ar",
    image: "/images/place.webp",
  },
  photos: ["/images/couple-3.webp"],
  music: { src: "/audio/song.mp3", enabled: true },
  seo: {
    title: "دعوة زفاف أحمد و إنجي",
    description: "يسعدنا دعوتكم لحضور حفل زفاف أحمد و إنجي — الأربعاء 9 ديسمبر 2026، من 3:30 عصرًا حتى 6:00 مساءً، قاعة نايل فلوري Nile Flori، كورنيش المعادي 🤍",
    // Leave "" to use the auto-generated card (src/app/opengraph-image.tsx).
    // To use your own photo: put a 1200x630 file in /public (e.g. /og.jpg) and set "/og.jpg".
    ogImage: "",
  },
  ui: {
    introCta: "اضغط لفتح الدعوة",
    introHint: "بكل الحب ندعوكم",
    countdownTitle: "العد التنازلي",
    countdownLabels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
    countdownDone: "تم الزفاف 🤍",
    saveTheDateTitle: "احفظ الموعد",
    groomFatherLabel: "والد العريس",
    brideFatherLabel: "والد العروسة",
    venueTitle: "مكان الحفل",
    openInMaps: "افتح في خرائط جوجل",
    footer: "في انتظاركم لتكتمل فرحتنا",
    musicPlay: "تشغيل الموسيقى",
    musicPause: "إيقاف الموسيقى",
    photoAlt: "صورة العروسين",
    venueImageAlt: "صورة القاعة",
    mapTitle: "خريطة موقع الحفل",
    share: "شارك الدعوة",
    shareText: "يسعدنا دعوتكم لحضور حفل زفاف أحمد و إنجي 🤍",
  },
} as const satisfies WeddingConfig;
