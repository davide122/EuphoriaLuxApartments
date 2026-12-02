import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopNav } from "@/components/nav/top-nav";
import { FooterSection } from "@/components/sections/footer";
import { StickyCta } from "@/components/sticky-cta";
import { NoirAnchor } from "@/components/ui/noir-anchor";
import { NoirLink } from "@/components/ui/noir-link";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { noir } from "@/lib/noir";
import { graph, ids, jsonLdScript, SITE, webPageNode } from "@/lib/schema";
import { VIDEO_SCENES, VIDEOS_BY_SLUG, type VideoScene } from "@/lib/videos";

export const dynamicParams = false;

export function generateStaticParams() {
  return VIDEO_SCENES.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = VIDEOS_BY_SLUG[slug];
  if (!v) return { robots: { index: false, follow: false } };
  const title = `${v.seoTitle} | ${noir.name}`;
  const url = `/video/${v.slug}`;
  return {
    title,
    description: v.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "video.other",
      url,
      title,
      description: v.seoDescription,
      siteName: noir.name,
      locale: "it_IT",
      images: [{ url: encodeURI(v.poster), alt: v.seoTitle }],
      videos: [{ url: `${SITE}${v.video}`, secureUrl: `${SITE}${v.video}`, type: "video/mp4", width: 720, height: 1280 }],
    },
    twitter: { card: "summary_large_image", title, description: v.seoDescription, images: [encodeURI(v.poster)] },
  };
}

function videoObject(v: VideoScene) {
  return {
    "@type": "VideoObject",
    "@id": `${SITE}/video/${v.slug}#video`,
    name: v.seoTitle,
    description: v.seoDescription,
    thumbnailUrl: [`${SITE}${encodeURI(v.poster)}`],
    uploadDate: v.uploadDate,
    duration: v.duration,
    contentUrl: `${SITE}${v.video}`,
    width: 720,
    height: 1280,
    inLanguage: "it-IT",
    isFamilyFriendly: true,
    publisher: { "@id": ids.org },
    about: { "@id": ids.suite(v.suite.toLowerCase()) },
    contentLocation: { "@id": ids.business },
  };
}

export default async function VideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = VIDEOS_BY_SLUG[slug];
  if (!v) notFound();
  const pageUrl = `${SITE}/video/${v.slug}`;
  const crumbs = [
    { href: "/", label: "Home" },
    { href: "/video", label: "Video" },
    { href: `/video/${v.slug}`, label: v.title },
  ];
  const others = VIDEO_SCENES.filter((x) => x.slug !== v.slug);
  const whatsappHref =
    noir.contacts.whatsapp +
    `?text=${encodeURIComponent(`Ciao, ho visto il video della suite ${v.suite}. Vorrei verificare disponibilità. Date: __/__/__ → __/__/__. Grazie.`)}`;

  return (
    <div className="relative flex min-h-[100svh] flex-col">
      <TopNav />
      <main className="relative flex-1 pt-[72px]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(
            graph(
              { ...webPageNode({ path: `/video/${v.slug}`, name: v.seoTitle, description: v.seoDescription, image: v.poster, breadcrumbId: `${pageUrl}#breadcrumb` }), mainEntity: { "@id": `${pageUrl}#video` } },
              videoObject(v),
              { ...breadcrumbJsonLd({ baseUrl: noir.siteUrl, items: crumbs }), "@context": undefined, "@id": `${pageUrl}#breadcrumb` },
            )
          )}
        />
        <section className="noir-container py-10 sm:py-16">
          <Breadcrumbs items={crumbs} />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center lg:gap-16">
            <video
              className="mx-auto aspect-[9/16] w-full max-w-[420px] rounded-2xl border border-white/10 bg-black object-cover"
              src={v.video}
              poster={encodeURI(v.poster)}
              controls
              playsInline
              preload="metadata"
              width={720}
              height={1280}
              aria-label={v.seoTitle}
            />
            <div>
              <div className="euphoria-kicker">{v.chapter} · Suite {v.suite}</div>
              <h1 className="noir-h1 mt-5 text-4xl leading-[1] text-noir-mist sm:text-6xl">{v.seoTitle}</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-noir-mist/85">“{v.title}” {v.copy}</p>
              <p className="mt-4 max-w-xl text-base leading-7 text-noir-muted">{v.seoDescription}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <NoirAnchor href={whatsappHref} target="_blank" rel="noreferrer" variant="primary">Chiedi le tue date</NoirAnchor>
                <NoirLink href={v.href} variant="ghost">Scopri la suite {v.suite}</NoirLink>
              </div>
            </div>
          </div>
          <h2 className="noir-h1 mt-20 text-3xl text-noir-mist sm:text-4xl">Altri video delle suite</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/video/${o.slug}`} className="block rounded-xl border border-white/10 p-5 transition hover:border-white/30">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-noir-champagne">Suite {o.suite}</span>
                  <span className="mt-2 block font-display text-xl text-white">{o.seoTitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <FooterSection />
      <StickyCta />
    </div>
  );
}
