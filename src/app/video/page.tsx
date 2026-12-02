import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TopNav } from "@/components/nav/top-nav";
import { FooterSection } from "@/components/sections/footer";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { noir } from "@/lib/noir";
import { graph, jsonLdScript, SITE, webPageNode } from "@/lib/schema";
import { VIDEO_SCENES } from "@/lib/videos";

const title = `Video delle suite con jacuzzi e sauna a Porto Empedocle | ${noir.name}`;
const description =
  "Guarda i video delle suite Passion e Infinity di Euphoria a Porto Empedocle (Agrigento): jacuzzi privata, sauna interna, allestimenti romantici.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/video" },
  openGraph: { type: "website", url: "/video", title, description, siteName: noir.name, locale: "it_IT" },
};

export default function VideoIndexPage() {
  return (
    <div className="relative flex min-h-[100svh] flex-col">
      <TopNav />
      <main className="relative flex-1 pt-[72px]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(
            graph({
              ...webPageNode({ path: "/video", name: "Video delle suite Euphoria", description, type: "CollectionPage" }),
              mainEntity: {
                "@type": "ItemList",
                itemListElement: VIDEO_SCENES.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/video/${v.slug}`, name: v.seoTitle })),
              },
            })
          )}
        />
        <section className="noir-container py-10 sm:py-16">
          <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/video", label: "Video" }]} />
          <h1 className="noir-h1 text-4xl text-noir-mist sm:text-6xl">Video delle suite con jacuzzi e sauna</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-noir-muted">{description}</p>
          <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {VIDEO_SCENES.map((v) => (
              <li key={v.slug}>
                <Link href={`/video/${v.slug}`} className="group block">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl border border-white/10">
                    <Image src={v.poster} alt={v.seoTitle} fill sizes="(max-width: 1023px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <span className="mt-3 block text-[10px] uppercase tracking-[0.2em] text-noir-champagne">Suite {v.suite}</span>
                  <span className="mt-1 block text-sm leading-6 text-white">{v.seoTitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
