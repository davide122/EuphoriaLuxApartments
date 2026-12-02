import { noir, suites, packages } from "@/lib/noir";
import { GOOGLE_REVIEWS_SUMMARY } from "@/lib/google-reviews";

/**
 * Grafo schema.org unico del sito.
 * Tutte le pagine puntano alle STESSE entità (@id stabili) così Google
 * consolida un solo Knowledge Graph per "Euphoria Luxury Suite".
 */
export const SITE = noir.siteUrl.replace(/\/$/, "");
export const ids = {
  org: `${SITE}/#org`,
  business: `${SITE}/#business`,
  website: `${SITE}/#website`,
  logo: `${SITE}/#logo`,
  suite: (slug: string) => `${SITE}/suites/${slug}#suite`,
} as const;

export const BRAND_NAME = `${noir.name} Luxury Suite`;

/** Varianti con cui le persone cercano il brand: aiutano Google a collegare le query. */
export const BRAND_ALIASES = [
  "Euphoria",
  "Euphoria Suite",
  "Euphoria Suites",
  "Euphoria Luxury Suites",
  "Euphoria Porto Empedocle",
  "Euphoria Spa Privata",
  "Euphoria Suite Agrigento",
  "Euphoria Passion",
  "Euphoria Infinity",
];

export const SITE_LAST_UPDATED = "2026-12-02";

const abs = (p: string) => (p.startsWith("http") ? p : `${SITE}${encodeURI(p.startsWith("/") ? p : `/${p}`)}`);

const IMAGES = [
  "/euphoria-suite-spa-privata-porto-empedocle.jpg",
  "/passion-letto-jacuzzi-sauna.jpg",
  "/infinity-letto.jpg",
  "/infinity-salotto.jpg",
  "/passion-jacuzzi.jpg",
  "/infinity-jacuzzi.jpg",
  "/infinity-cucina.jpg",
].map(abs);

const AMENITIES = [
  "Jacuzzi privata in suite",
  "Sauna privata interna",
  "Cucina completa con forno",
  "Wi‑Fi gratuito",
  "Aria condizionata",
  "Smart TV con Netflix",
  "Self check-in con tastierino 24h",
  "Aperitivo di benvenuto con prosecco incluso",
  "Luci LED immersive",
  "Colazione in suite (opzionale)",
  "Allestimento romantico su richiesta",
].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true }));

// Solo canali diretti: niente OTA (Booking & co.) nel profilo del brand.
const SAME_AS = [GOOGLE_REVIEWS_SUMMARY.place_url].filter(Boolean);

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "Via Marullo 2",
  postalCode: "92014",
  addressLocality: "Porto Empedocle",
  addressRegion: "AG",
  addressCountry: "IT",
};

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ids.org,
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    url: `${SITE}/`,
    logo: {
      "@type": "ImageObject",
      "@id": ids.logo,
      url: `${SITE}/android-chrome-512x512.png`,
      contentUrl: `${SITE}/android-chrome-512x512.png`,
      width: 512,
      height: 512,
      caption: BRAND_NAME,
    },
    image: { "@id": ids.logo },
    email: noir.contacts.email,
    telephone: noir.contacts.phone,
    address: ADDRESS,
    sameAs: SAME_AS,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: noir.contacts.phone,
      contactType: "reservations",
      availableLanguage: ["Italian"],
      areaServed: "IT",
    },
  };
}

export function businessNode() {
  return {
    "@type": ["LodgingBusiness", "DaySpa"],
    "@id": ids.business,
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    description:
      "Due suite di lusso per coppie a Porto Empedocle (Agrigento) con SPA privata: jacuzzi e sauna ad uso esclusivo, cucina completa, self check-in e aperitivo con prosecco incluso. A pochi minuti da Scala dei Turchi e Valle dei Templi.",
    slogan: "Il mondo fuori. Voi, dentro.",
    url: `${SITE}/`,
    image: IMAGES,
    logo: { "@id": ids.logo },
    telephone: noir.contacts.phone,
    email: noir.contacts.email,
    address: ADDRESS,
    hasMap: GOOGLE_REVIEWS_SUMMARY.place_url,
    areaServed: [
      { "@type": "City", name: "Porto Empedocle" },
      { "@type": "City", name: "Agrigento" },
      { "@type": "AdministrativeArea", name: "Provincia di Agrigento" },
      { "@type": "AdministrativeArea", name: "Sicilia" },
    ],
    priceRange: `€${packages[0].price}–€${Math.max(...packages.map((p) => p.price))}`,
    currenciesAccepted: "EUR",
    numberOfRooms: suites.length,
    knowsLanguage: "it",
    amenityFeature: AMENITIES,
    keywords:
      "spa privata, suite con jacuzzi, suite con sauna, suite romantica, jacuzzi privata, day use spa, weekend romantico, Porto Empedocle, Agrigento, Scala dei Turchi, Valle dei Templi, Sicilia",
    containsPlace: suites.map((s) => ({ "@id": ids.suite(s.slug) })),
    makesOffer: packages.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: `${p.tagline} ${p.bullets.join(" · ")}`,
      price: p.price,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE}/prenota`,
      seller: { "@id": ids.business },
    })),
    tourBookingPage: `${SITE}/prenota`,
    sameAs: SAME_AS,
    parentOrganization: { "@id": ids.org },
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE}/prenota`, inLanguage: "it-IT" },
      result: { "@type": "LodgingReservation", name: "Prenotazione suite Euphoria" },
    },
  };
}

export function suiteNode(slug: string) {
  const s = suites.find((x) => x.slug === slug);
  if (!s) return null;
  const m2 = parseInt(s.size, 10);
  return {
    "@type": ["Suite", "HotelRoom"],
    "@id": ids.suite(s.slug),
    name: `Suite ${s.name} — ${BRAND_NAME}`,
    description: `${s.tagline} ${s.forWho}`,
    url: `${SITE}/suites/${s.slug}`,
    image: [abs(s.cover), abs(s.preview)],
    floorSize: { "@type": "QuantitativeValue", value: m2, unitCode: "MTK" },
    occupancy: { "@type": "QuantitativeValue", maxValue: 2, unitText: "persone" },
    ...(s.highlights.some((h) => /king/i.test(h)) ? { bed: { "@type": "BedDetails", typeOfBed: "King size", numberOfBeds: 1 } } : {}),
    numberOfRooms: 1,
    amenityFeature: s.highlights.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    containedInPlace: { "@id": ids.business },
    offers: {
      "@type": "Offer",
      price: noir.startingFrom,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${SITE}/prenota?suite=${s.slug}`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: noir.startingFrom,
        priceCurrency: "EUR",
        unitText: "notte",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
      },
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: `${SITE}/`,
    name: BRAND_NAME,
    alternateName: BRAND_ALIASES,
    description: "Suite con SPA privata (jacuzzi e sauna) a Porto Empedocle, vicino Agrigento.",
    inLanguage: "it-IT",
    publisher: { "@id": ids.org },
  };
}

/** Grafo globale (in layout): presente su tutte le pagine. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode(), businessNode(), ...suites.map((s) => suiteNode(s.slug)!)],
  };
}

export function webPageNode(args: {
  path: string;
  name: string;
  description: string;
  image?: string;
  type?: string;
  dateModified?: string;
  breadcrumbId?: string;
}) {
  const url = `${SITE}${args.path === "/" ? "/" : args.path}`;
  return {
    "@type": args.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: args.name,
    description: args.description,
    inLanguage: "it-IT",
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.business },
    ...(args.image ? { primaryImageOfPage: { "@type": "ImageObject", url: abs(args.image) } } : {}),
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
    ...(args.breadcrumbId ? { breadcrumb: { "@id": args.breadcrumbId } } : {}),
  };
}

export function faqNode(path: string, faqs: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE}${path === "/" ? "/" : path}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function graph(...nodes: Array<Record<string, unknown> | null | undefined>) {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}

/** Aggiunge il brand al title solo se manca e se resta entro ~65 caratteri. */
export function brandTitle(title: string) {
  if (/euphoria/i.test(title)) return title;
  const withBrand = `${title} | ${noir.name}`;
  return withBrand.length <= 65 ? withBrand : title;
}

export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
