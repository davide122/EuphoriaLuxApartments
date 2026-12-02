import { TopNav } from "@/components/nav/top-nav";
import { HeroSection } from "@/components/hero/hero-section";
import { ExperienceSection } from "@/components/sections/experience";
import { CinematicScrollSection } from "@/components/sections/cinematic-scroll";
import { AmbientOrchestrator } from "@/components/ambient/ambient-orchestrator";
import { SuitesSection } from "@/components/sections/suites";
import { RomanticPackagesSection } from "@/components/sections/romantic-packages";
import { GallerySection } from "@/components/sections/gallery";
import { ImagineSection } from "@/components/sections/imagine-section";
import { FaqSection } from "@/components/sections/faq";
import { LocationSection } from "@/components/sections/location";
import { FinalCtaSection } from "@/components/sections/final-cta";
import { FooterSection } from "@/components/sections/footer";
import { StickyCta } from "@/components/sticky-cta";
import { OccasionsSection } from "@/components/sections/occasions";
import { VoucherSection } from "@/components/sections/voucher";
import { GoogleReviewsSection } from "@/components/sections/google-reviews";
// import { InstagramSection } from "@/components/sections/instagram"; // feed nascosto per ora — token non attivo
import { OCCASIONS } from "@/lib/occasions";
import type { Metadata } from "next";
import { faqNode, graph, jsonLdScript, SITE_LAST_UPDATED, webPageNode } from "@/lib/schema";

const homeFaqs = [
  {
    q: "Jacuzzi e sauna sono davvero private?",
    a: "Sì. Sono dentro la suite e restano a vostro uso esclusivo per tutto il soggiorno.",
  },
  {
    q: "Che differenza c’è tra Passion e Infinity?",
    a: "Passion è un ambiente unico da 55 m², con tutto vicino. Infinity misura 77 m² e offre più spazio tra zona notte, living e cucina. Jacuzzi e sauna sono presenti in entrambe.",
  },
  {
    q: "Posso fare colazione in suite?",
    a: "Sì. Potete fare colazione restando nella vostra suite.",
  },
  {
    q: "Ci sono cucina e forno?",
    a: "Sì. Entrambe hanno una cucina completa con forno.",
  },
  {
    q: "Come funziona l’ingresso?",
    a: "Ricevete un codice per il tastierino. Entrate e uscite senza passare dalla reception.",
  },
  {
    q: "Posso organizzare anniversari o sorprese?",
    a: "Sì. Il pacchetto romantico essenziale parte da €10 e include petali di rosa, atmosfera calda, luci accese e suite climatizzata al vostro arrivo. Per richieste personalizzate, scriveteci direttamente.",
  },
  {
    q: "Quanto costa e come prenoto?",
    a: "Le suite partono da €150 a notte e includono un aperitivo di benvenuto con tagliere di salumi e una bottiglia di prosecco. Scriveteci su WhatsApp con le date: vi mandiamo disponibilità e prezzo.",
  },
] as const;

export const metadata: Metadata = {
  title: { absolute: "Suite con jacuzzi e sauna private a Porto Empedocle | Euphoria" },
  alternates: { canonical: "/" },
};

function jsonLdHome() {
  return graph(
    webPageNode({
      path: "/",
      name: "Euphoria Luxury Suite — Suite con SPA privata a Porto Empedocle",
      description:
        "Due suite romantiche con jacuzzi e sauna private a Porto Empedocle, vicino Agrigento. Self check-in, cucina, aperitivo con prosecco. Da 150€ a coppia.",
      image: "/euphoria-suite-spa-privata-porto-empedocle.jpg",
      dateModified: SITE_LAST_UPDATED,
    }),
    faqNode("/", homeFaqs),
  );
}

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col">
      <TopNav />
      <main className="relative flex-1">
        <AmbientOrchestrator />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript(jsonLdHome())}
        />
        <HeroSection />
        <OccasionsSection moments={OCCASIONS.map(({ slug, label, line, detail, hero }) => ({ slug, label, line, detail, image: hero.image }))} />
        <ExperienceSection />
        <CinematicScrollSection />
        <SuitesSection />
        <RomanticPackagesSection />
        <GoogleReviewsSection />
        <VoucherSection />
        {/* InstagramSection nascosto per ora — token non attivo */}
        <GallerySection />
        <ImagineSection />
        <FaqSection faqs={homeFaqs} />
        <LocationSection />
        <FinalCtaSection />
        <FooterSection />
      </main>
      <StickyCta />
    </div>
  );
}
