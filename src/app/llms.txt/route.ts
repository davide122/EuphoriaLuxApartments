import { noir, packages, suites } from "@/lib/noir";
import { BLOG_POSTS, SEO_LANDINGS } from "@/lib/seo-content";
import { BRAND_NAME, SITE } from "@/lib/schema";

export const dynamic = "force-static";

/** llms.txt: riassunto leggibile dai modelli AI, generato dagli stessi dati del sito. */
export function GET() {
  const lines = [
    `# ${BRAND_NAME}`,
    "",
    `> Due suite di lusso per coppie con SPA privata (jacuzzi e sauna ad uso esclusivo) in ${noir.address}, Sicilia — a pochi minuti da Scala dei Turchi e Valle dei Templi (Agrigento). Self check-in con tastierino, cucina completa con forno, Wi‑Fi, aria condizionata, Netflix. ${noir.welcomeIncluded} incluso. Da €${noir.startingFrom} a notte. Prenotazione diretta via WhatsApp.`,
    "",
    "## Contatti",
    `- Sito: ${SITE}/`,
    `- Prenota: ${SITE}/prenota`,
    `- WhatsApp: ${noir.contacts.whatsapp}`,
    `- Telefono: ${noir.contacts.phone}`,
    `- Email: ${noir.contacts.email}`,
    `- Indirizzo: ${noir.address}`,
    "",
    "## Suite",
    ...suites.map((s) => `- [Suite ${s.name} (${s.size})](${SITE}/suites/${s.slug}): ${s.tagline} ${s.highlights.join(", ")}.`),
    "",
    "## Formule e prezzi",
    ...packages.map((p) => `- ${p.name} — €${p.price} (${p.durationLabel}): ${p.bullets.join("; ")}.`),
    `- [Voucher regalo](${SITE}/voucher): da €90, validità 12 mesi.`,
    "",
    "## Occasioni e luoghi",
    ...SEO_LANDINGS.map((l) => `- [${l.title}](${SITE}/${l.slug}): ${l.metaDescription}`),
    "",
    "## Guide",
    ...BLOG_POSTS.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.metaDescription}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
