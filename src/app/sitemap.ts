import { type MetadataRoute } from "next";
import { suites } from "@/lib/noir";
import { BLOG_POSTS, SEO_LANDINGS } from "@/lib/seo-content";
import { SITE, SITE_LAST_UPDATED } from "@/lib/schema";
import { VIDEO_SCENES } from "@/lib/videos";

// Next non fa l’escape XML nei campi video: lo facciamo noi.
const x = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const seconds = (iso: string) => Number(iso.replace(/\D/g, ""));

/**
 * Sitemap dinamica (unica fonte: NON rimettere public/sitemap.xml, la oscurerebbe).
 * - solo pagine indicizzabili (niente /prenota, /ospiti, /admin: sono noindex)
 * - lastmod reali e stabili: se cambiano a ogni build Google smette di fidarsi
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const site = new Date(SITE_LAST_UPDATED);
  const img = (p: string) => `${SITE}${encodeURI(p)}`;
  const latest = (...dates: Array<string | undefined>) =>
    new Date(Math.max(...dates.filter(Boolean).map((d) => new Date(d!).getTime())));

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/`,
      lastModified: site,
      changeFrequency: "weekly",
      priority: 1,
      images: ["/euphoria-suite-spa-privata-porto-empedocle.jpg", "/passion-letto-jacuzzi-sauna.jpg", "/infinity-letto.jpg", "/infinity-salotto.jpg"].map(img),
    },
    {
      url: `${SITE}/suites`,
      lastModified: site,
      changeFrequency: "weekly",
      priority: 0.95,
      images: suites.flatMap((s) => [s.cover, s.preview]).map(img),
    },
    ...suites.map((s) => ({
      url: `${SITE}/suites/${s.slug}`,
      lastModified: site,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [s.cover, s.preview].map(img),
    })),
    {
      url: `${SITE}/voucher`,
      lastModified: site,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [img("/passion-letto-jacuzzi-sauna.jpg")],
    },
    ...SEO_LANDINGS.map((l) => ({
      url: `${SITE}/${l.slug}`,
      lastModified: l.dateModifiedISO ? new Date(l.dateModifiedISO) : site,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [img(l.hero.image.src)],
    })),
    {
      url: `${SITE}/blog`,
      lastModified: latest(...BLOG_POSTS.map((p) => p.dateModifiedISO ?? p.datePublishedISO)),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE}/blog/${p.slug}`,
      lastModified: new Date(p.dateModifiedISO ?? p.datePublishedISO),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [img(p.heroImage.src)],
    })),
    {
      url: `${SITE}/video`,
      lastModified: site,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...VIDEO_SCENES.map((v) => ({
      url: `${SITE}/video/${v.slug}`,
      lastModified: new Date(v.uploadDate),
      changeFrequency: "yearly" as const,
      priority: 0.55,
      videos: [
        {
          title: x(v.seoTitle),
          description: x(v.seoDescription),
          thumbnail_loc: img(v.poster),
          content_loc: `${SITE}${v.video}`,
          duration: seconds(v.duration),
          publication_date: v.uploadDate,
          family_friendly: "yes" as const,
        },
      ],
    })),
    {
      url: `${SITE}/collabora`,
      lastModified: site,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const seen = new Set<string>();
  return entries.filter((e) => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}
