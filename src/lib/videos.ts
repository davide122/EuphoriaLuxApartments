/**
 * Video reali delle suite. Fonte unica per:
 * - la sezione cinematica in home (client)
 * - le pagine /video/[slug] (una pagina "watch" per video: requisito Google per indicizzarli)
 * - VideoObject JSON-LD e sitemap video
 */
export const VIDEO_SCENES = [
  {
    slug: "passion-chi-inviteresti-qui",
    suite: "Passion",
    chapter: "01",
    kicker: "Il primo sguardo",
    title: "Chi inviteresti qui?",
    copy: "Una stanza raccolta, una luce che cambia tutto e la jacuzzi a pochi passi dal letto.",
    seoTitle: "Suite Passion con jacuzzi privata a Porto Empedocle — video",
    seoDescription:
      "Video della suite Passion di Euphoria a Porto Empedocle (Agrigento): un unico ambiente da 55 m² con letto, jacuzzi privata con LED e sauna interna.",
    video: "/videos/passion-invito.mp4",
    poster: "/videos/posters/suite-passion-chi-inviteresti-qui.jpg",
    duration: "PT9S",
    uploadDate: "2026-09-14T19:44:28+02:00",
    href: "/suites/passion",
    accent: "#ff6fbd",
  },
  {
    slug: "passion-un-bacio-e-troppo-poco",
    suite: "Passion",
    chapter: "02",
    kicker: "Solo per voi",
    title: "Un bacio è troppo poco.",
    copy: "Petali, acqua calda e silenzio. Fuori può aspettare: dentro avete già tutto.",
    seoTitle: "Jacuzzi privata in suite con petali di rosa — video Passion",
    seoDescription:
      "Video dell’allestimento romantico nella suite Passion di Euphoria: petali di rosa, jacuzzi privata e atmosfera per coppie a Porto Empedocle, vicino Agrigento.",
    video: "/videos/passion-bacio.mp4",
    poster: "/videos/posters/suite-passion-un-bacio-e-troppo-poco.jpg",
    duration: "PT33S",
    uploadDate: "2026-09-14T19:44:28+02:00",
    href: "/suites/passion",
    accent: "#f4b8df",
  },
  {
    slug: "passion-la-sorpresa",
    suite: "Passion",
    chapter: "03",
    kicker: "La sorpresa",
    title: "Le parole possono aspettare.",
    copy: "Luci accese, atmosfera pronta. Voi dovete soltanto aprire la porta.",
    seoTitle: "Sorpresa romantica in suite con jacuzzi — video Passion",
    seoDescription:
      "Video di una sorpresa romantica nella suite Passion: luci accese, atmosfera pronta all’arrivo, jacuzzi e sauna private. Idea per anniversari e proposte vicino ad Agrigento.",
    video: "/videos/passion-sorpresa.mp4",
    poster: "/videos/posters/suite-passion-la-sorpresa.jpg",
    duration: "PT46S",
    uploadDate: "2026-09-14T19:44:28+02:00",
    href: "/suites/passion",
    accent: "#ff4d9d",
  },
  {
    slug: "infinity-dove-vorresti-essere",
    suite: "Infinity",
    chapter: "04",
    kicker: "Più spazio, stesso incanto",
    title: "Dove vorresti essere adesso?",
    copy: "Settantasette metri quadrati tra living, cucina, zona notte e una SPA che resta soltanto vostra.",
    seoTitle: "Suite Infinity 77 m² con jacuzzi e sauna — video tour",
    seoDescription:
      "Video tour della suite Infinity di Euphoria a Porto Empedocle: 77 m² tra living, cucina completa, zona notte, jacuzzi privata e sauna interna.",
    video: "/videos/infinity-dove.mp4",
    poster: "/videos/posters/suite-infinity-dove-vorresti-essere.jpg",
    duration: "PT50S",
    uploadDate: "2026-09-14T19:44:28+02:00",
    href: "/suites/infinity",
    accent: "#a98cff",
  },
] as const;

export type VideoScene = (typeof VIDEO_SCENES)[number];

export const VIDEOS_BY_SLUG: Record<string, VideoScene> = Object.fromEntries(
  VIDEO_SCENES.map((v) => [v.slug, v])
);
