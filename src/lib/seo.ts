import { SITE } from "./site";

export const PAGE_SEO = {
  home: {
    title: `${SITE.artist} — Fine Line & Micro-Realism Tattoo Artist`,
    description: SITE.description,
    path: "/",
  },
  works: {
    title: "Portfolio — Fine Line & Micro-Realism Tattoos",
    description:
      "A selected portfolio of fine line and micro-realism tattoos by Firat Yucedag. Each piece is drawn from scratch, one-of-a-kind, inked in İzmir, İstanbul and on guest spots across Europe.",
    path: "/works",
  },
  design: {
    title: "Available Fine Line Tattoo Designs",
    description:
      "Ready-made fine line and micro-realism tattoo designs by Firat Yucedag. Each design is drawn from scratch and inked only once — reserve one before it finds its person.",
    path: "/design",
  },
  guest: {
    title: "Cities & Tour Dates — İzmir, İstanbul, Europe",
    description:
      "Fine line tattoos in İzmir and İstanbul all year, and guest spots across Europe. See the tour dates and request a session.",
    path: "/guest",
  },
  booking: {
    title: "Booking — Request a Custom Tattoo",
    description:
      "Request a custom fine line or micro-realism tattoo appointment with Firat Yucedag. Share your idea, choose an available city and let’s design something meaningful together.",
    path: "/booking",
  },
} as const;

export const PAGE_SEO_TR: Record<keyof typeof PAGE_SEO, { title: string; description: string; path: string }> = {
  home: {
    title: "Fırat Yücedağ — Fine Line ve Mikro Realizm Dövme Sanatçısı",
    description:
      "İzmir, İstanbul ve Avrupa’da konsept fine line ve mikro realizm dövme. Her tasarım sıfırdan ve sana özel çizilir. Hikâyeni anlat, randevu iste.",
    path: "/tr",
  },
  works: {
    title: "İşler — Fine Line ve Mikro Realizm Dövmeler",
    description:
      "Fırat Yücedağ’ın fine line ve mikro realizm dövmelerinden seçmeler. Hepsi sıfırdan çizildi; İzmir’de, İstanbul’da ve Avrupa’da yapıldı.",
    path: "/tr/works",
  },
  design: {
    title: "Hazır Fine Line Dövme Tasarımları",
    description:
      "Fırat Yücedağ’ın hazır fine line ve mikro realizm dövme tasarımları. Her tasarım yalnızca bir kez yapılır.",
    path: "/tr/design",
  },
  guest: {
    title: "Şehirler ve Tur Tarihleri — İzmir, İstanbul, Avrupa",
    description:
      "Yıl boyunca İzmir ve İstanbul’da, tur tarihlerinde Avrupa şehirlerinde fine line dövme. Tarihlere bak, randevu iste.",
    path: "/tr/guest",
  },
  booking: {
    title: "Randevu — Sana Özel Dövme",
    description:
      "Fırat Yücedağ’dan sana özel fine line ya da mikro realizm dövme için randevu iste. Fikrini anlat, şehrini seç, gerisini birlikte şekillendirelim.",
    path: "/tr/booking",
  },
};

export function absoluteUrl(path: string) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${clean === "/" ? "" : clean}`;
}

/** Person schema.org JSON-LD for the artist. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}#person`,
    name: SITE.artist,
    alternateName: SITE.name,
    jobTitle: "Tattoo Artist",
    description: SITE.description,
    image: `${SITE.url}/opengraph-image.jpg`,
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    telephone: SITE.phoneE164,
    knowsAbout: [...SITE.styles],
    sameAs: [SITE.instagram, SITE.pinterest],
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
  };
}

/** LocalBusiness / TattooParlor schema.org JSON-LD. */
export function tattooBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
    "@id": `${SITE.url}#business`,
    name: SITE.name,
    alternateName: `${SITE.artist} Tattoo`,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/opengraph-image.jpg`,
    logo: `${SITE.url}/icon.png`,
    telephone: SITE.phoneE164,
    email: SITE.email,
    priceRange: "€€€",
    founder: { "@type": "Person", "@id": `${SITE.url}#person` },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.location.city,
      addressRegion: SITE.location.region,
      addressCountry: SITE.location.countryCode,
    },
    areaServed: SITE.areasServed.map((c) => ({ "@type": "Country", name: c })),
    sameAs: [SITE.instagram, SITE.pinterest],
    makesOffer: SITE.styles.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `${s} Tattoo` },
    })),
  };
}

/** WebSite schema. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.shortDescription,
    publisher: { "@id": `${SITE.url}#person` },
    inLanguage: ["en", "tr"],
  };
}

/** Small helper for rendering JSON-LD safely. */
export function jsonLdScriptProps(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  } as const;
}
