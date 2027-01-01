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

/** Titles and descriptions for the other languages. Addresses follow the English ones: /de, /de/works ... */
export const PAGE_SEO_I18N: Record<
  "tr" | "de" | "fr" | "es",
  Record<keyof typeof PAGE_SEO, { title: string; description: string }>
> = {
  tr: {
    home: {
      title: "Fırat Yücedağ — Fine Line ve Mikro Realizm Dövme Sanatçısı",
      description:
        "İzmir, İstanbul ve Avrupa’da konsept fine line ve mikro realizm dövme. Her tasarım sıfırdan ve sana özel çizilir. Hikâyeni anlat, randevu iste.",
    },
    works: {
      title: "İşler — Fine Line ve Mikro Realizm Dövmeler",
      description:
        "Fırat Yücedağ’ın fine line ve mikro realizm dövmelerinden seçmeler. Hepsi sıfırdan çizildi; İzmir’de, İstanbul’da ve Avrupa’da yapıldı.",
    },
    design: {
      title: "Hazır Fine Line Dövme Tasarımları",
      description:
        "Fırat Yücedağ’ın hazır fine line ve mikro realizm dövme tasarımları. Her tasarım yalnızca bir kez yapılır.",
    },
    guest: {
      title: "Şehirler ve Tur Tarihleri — İzmir, İstanbul, Avrupa",
      description:
        "Yıl boyunca İzmir ve İstanbul’da, tur tarihlerinde Avrupa şehirlerinde fine line dövme. Tarihlere bak, randevu iste.",
    },
    booking: {
      title: "Randevu — Sana Özel Dövme",
      description:
        "Fırat Yücedağ’dan sana özel fine line ya da mikro realizm dövme için randevu iste. Fikrini anlat, şehrini seç, gerisini birlikte şekillendirelim.",
    },
  },
  de: {
    home: {
      title: "Fırat Yücedağ — Fine-Line- und Mikrorealismus-Tattoos",
      description:
        "Konzeptuelle Fine-Line- und Mikrorealismus-Tattoos in Izmir und Istanbul und auf Tour in Europa. Jedes Design entsteht neu, nur für dich.",
    },
    works: {
      title: "Arbeiten — Fine-Line- und Mikrorealismus-Tattoos",
      description:
        "Ausgewählte Fine-Line- und Mikrorealismus-Tattoos von Fırat Yücedağ. Von Grund auf gezeichnet, gestochen in Izmir, Istanbul und ganz Europa.",
    },
    design: {
      title: "Freie Fine-Line-Tattoo-Designs",
      description:
        "Fertige Fine-Line- und Mikrorealismus-Designs von Fırat Yücedağ. Jedes Design wird nur einmal gestochen.",
    },
    guest: {
      title: "Städte und Tourdaten — Izmir, Istanbul, Europa",
      description:
        "Fine-Line-Tattoos das ganze Jahr in Izmir und Istanbul und auf Tour in Europa. Termine ansehen und anfragen.",
    },
    booking: {
      title: "Termin — Dein individuelles Tattoo",
      description:
        "Frag einen Termin für dein individuelles Fine-Line- oder Mikrorealismus-Tattoo bei Fırat Yücedağ an. Erzähl deine Idee und wähle deine Stadt.",
    },
  },
  fr: {
    home: {
      title: "Fırat Yücedağ — Tatoueur fine line et micro-réalisme",
      description:
        "Tatouage conceptuel fine line et micro-réalisme à Izmir, à Istanbul et en tournée en Europe. Chaque dessin est créé pour toi, à partir de ton histoire.",
    },
    works: {
      title: "Travaux — Tatouages fine line et micro-réalisme",
      description:
        "Une sélection de tatouages fine line et micro-réalisme de Fırat Yücedağ, dessinés de zéro et réalisés à Izmir, à Istanbul et en Europe.",
    },
    design: {
      title: "Dessins de tatouage fine line disponibles",
      description:
        "Dessins fine line et micro-réalisme de Fırat Yücedağ, prêts à tatouer. Chaque dessin n’est réalisé qu’une seule fois.",
    },
    guest: {
      title: "Villes et dates de tournée — Izmir, Istanbul, Europe",
      description:
        "Tatouage fine line toute l’année à Izmir et Istanbul, et en tournée en Europe. Consulte les dates et demande un rendez-vous.",
    },
    booking: {
      title: "Rendez-vous — Ton tatouage sur mesure",
      description:
        "Demande un rendez-vous pour un tatouage fine line ou micro-réalisme sur mesure avec Fırat Yücedağ. Raconte ton idée et choisis ta ville.",
    },
  },
  es: {
    home: {
      title: "Fırat Yücedağ — Tatuador fine line y microrrealismo",
      description:
        "Tatuajes conceptuales fine line y microrrealismo en Izmir, Estambul y Europa. Cada diseño se crea desde cero, a partir de tu historia.",
    },
    works: {
      title: "Trabajos — Tatuajes fine line y microrrealismo",
      description:
        "Una selección de tatuajes fine line y microrrealismo de Fırat Yücedağ, dibujados desde cero y realizados en Izmir, Estambul y Europa.",
    },
    design: {
      title: "Diseños de tatuaje fine line disponibles",
      description:
        "Diseños fine line y microrrealismo de Fırat Yücedağ listos para tatuar. Cada diseño se realiza una sola vez.",
    },
    guest: {
      title: "Ciudades y fechas de gira — Izmir, Estambul, Europa",
      description:
        "Tatuajes fine line todo el año en Izmir y Estambul, y de gira por Europa. Mira las fechas y pide tu cita.",
    },
    booking: {
      title: "Cita — Tu tatuaje a medida",
      description:
        "Pide cita para un tatuaje fine line o microrrealismo a medida con Fırat Yücedağ. Cuéntame tu idea y elige tu ciudad.",
    },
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
    inLanguage: ["en", "tr", "de", "fr", "es"],
  };
}

/** Small helper for rendering JSON-LD safely. */
export function jsonLdScriptProps(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
  } as const;
}
