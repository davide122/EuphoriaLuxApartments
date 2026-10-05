import { CarouselControls } from "@/components/ui/carousel-controls";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { galleryFrames } from "@/lib/noir";

export function GallerySection() {
  return (
    <section id="galleria" data-ambient="noir" className="relative z-10 py-16 sm:py-24">
      <div className="noir-container">
        <SectionHeader
          eyebrow="Le suite, davvero"
          title="Quello che vedete sarà tutto vostro."
          description="Sono foto reali di Passion e Infinity. Nessuna stanza campione, nessuna spa condivisa: prenotate proprio questi spazi."
        />

        <CarouselControls railId="gallery-cards" label="Esplora le foto" count={galleryFrames.length} className="mt-10" />

        <div id="gallery-cards" role="region" aria-label="Esplora le foto" aria-roledescription="carosello" aria-describedby="gallery-cards-hint" tabIndex={0} className="carousel-rail euphoria-snap-rail -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          {galleryFrames.map((frame) => (
            <figure
              key={frame.src}
              className="relative aspect-[3/4] min-w-[78vw] snap-center overflow-hidden rounded-2xl border border-white/15 sm:min-w-[54vw] lg:min-w-[36vw]"
            >
              <Image
                src={encodeURI(frame.src)}
                alt={frame.label}
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1023px) 54vw, 36vw"
                className="object-cover object-center transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-3 bottom-3 text-[9px] uppercase leading-4 tracking-[0.16em] text-white/75">
                {frame.label}
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
