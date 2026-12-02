import type { SeoLanding } from "@/lib/seo-content";
import { noir } from "@/lib/noir";

/**
 * Landing locali (città da cui arrivano gli ospiti) e stagionali.
 * Tempi di percorrenza: indicativi, in auto da Porto Empedocle, traffico normale.
 * Contenuti scritti per ogni città: niente copia-incolla (Google penalizza le "doorway pages").
 */

const UPDATED = "2026-12-02";
const P = noir.startingFrom;
const passionImg = { src: "/passion-letto-jacuzzi-sauna.jpg", alt: "Suite Passion con letto, jacuzzi privata e sauna" };
const infinityImg = { src: "/infinity-salotto.jpg", alt: "Suite Infinity: living, cucina e jacuzzi privata" };
const jacuzziImg = { src: "/passion-jacuzzi.jpg", alt: "Jacuzzi privata in suite a Porto Empedocle" };
const infinityBed = { src: "/infinity-letto.jpg", alt: "Zona notte della suite Infinity a Porto Empedocle" };

export type CityLanding = SeoLanding & { city: string; driveTime: string };

export const CITY_LANDINGS: CityLanding[] = [
  {
    slug: "spa-privata-vicino-favara",
    city: "Favara",
    driveTime: "circa 25 minuti",
    primaryKeyword: "spa privata Favara",
    title: "Spa privata vicino Favara",
    metaTitle: "Spa privata vicino Favara: suite con jacuzzi e sauna | Euphoria",
    metaDescription:
      "Da Favara in circa 25 minuti: suite con jacuzzi e sauna private a Porto Empedocle. Day use 3 ore da €90 o una notte da €150 con aperitivo e prosecco.",
    ogTitle: "Da Favara a una spa tutta vostra in 25 minuti",
    ogDescription: "Jacuzzi e sauna private, ingresso autonomo, aperitivo incluso. Day use o notte.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "passion",
    relatedBlogSlugs: ["spa-privata-agrigento-dove-andare", "spa-privata-porto-empedocle-coppie"],
    hero: {
      eyebrow: "Da Favara · circa 25 minuti",
      h1: "Spa privata vicino Favara: staccare senza fare un viaggio.",
      sub: `Da Favara a Porto Empedocle ci vogliono circa 25 minuti. Jacuzzi e sauna sono dentro la suite e restano solo vostre. Day use da €90, notte da €${P}.`,
      image: jacuzziImg,
    },
    blocks: [
      {
        title: "Abbastanza vicina per un pomeriggio, abbastanza lontana per cambiare aria",
        body: "Quando si abita a Favara, la serata “diversa” di solito vuol dire uscire ad Agrigento o andare al mare. Una suite con spa privata è un’alternativa: in mezz’ora siete dentro, con la porta chiusa e nessun altro intorno. Niente turni in piscina, niente accappatoi condivisi.",
        bullets: ["Day use di 3 ore, dalle 10 alle 22, con fascia a scelta", "Pernottamento con check-in tramite tastierino", "Aperitivo di benvenuto incluso in entrambe le formule"],
      },
      {
        title: "Il day use è la formula più scelta da chi vive in zona",
        body: "Se non vi serve dormire fuori, 3 ore bastano per un percorso completo: sauna, jacuzzi, un brindisi e un po’ di silenzio. Il day use costa €90 e comprende l’aperitivo. Se invece volete svegliarvi senza sveglia, la notte parte da €" + P + ".",
      },
      {
        title: "Come arrivare da Favara",
        body: "Il percorso più semplice passa da Agrigento e prosegue verso Porto Empedocle. Per i tempi esatti controllate Maps al momento della partenza. L’indirizzo è Via Marullo 2, e il codice d’ingresso lo ricevete prima dell’arrivo.",
      },
    ],
    faqs: [
      { q: "Quanto dista Euphoria da Favara?", a: "Circa 25 minuti in auto, passando da Agrigento. Il tempo varia con il traffico." },
      { q: "Posso prenotare solo qualche ora?", a: "Sì. Il day use dura 3 ore, costa €90, si fa tra le 10 e le 22 e include l’aperitivo di benvenuto." },
      { q: "Jacuzzi e sauna sono condivise?", a: "No: sono dentro la suite e sono ad uso esclusivo." },
    ],
  },
  {
    slug: "spa-privata-vicino-licata",
    city: "Licata",
    driveTime: "circa 55 minuti",
    primaryKeyword: "spa privata Licata",
    title: "Spa privata vicino Licata",
    metaTitle: "Spa privata vicino Licata: suite con jacuzzi e sauna | Euphoria",
    metaDescription:
      "Da Licata in circa un’ora lungo la costa: suite con jacuzzi e sauna private a Porto Empedocle, vicino Scala dei Turchi. Da €150 a notte, aperitivo incluso.",
    ogTitle: "Da Licata a una suite con spa privata, lungo la costa",
    ogDescription: "Un’ora di statale sul mare e la serata è solo vostra: jacuzzi, sauna, prosecco.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["weekend-scala-dei-turchi-suite-spa", "weekend-romantico-agrigento-itinerario-sera-notte"],
    hero: {
      eyebrow: "Da Licata · circa 55 minuti",
      h1: "Spa privata vicino Licata: una notte fuori, a un’ora da casa.",
      sub: `Si arriva lungo la SS115, in circa 55 minuti. Vi aspettano jacuzzi e sauna private, la cucina e un aperitivo con prosecco. Da €${P} a notte.`,
      image: infinityBed,
    },
    blocks: [
      {
        title: "Perché conviene dormire qui (e non fare avanti e indietro)",
        body: "Dopo sauna, jacuzzi e un bicchiere di prosecco, rimettersi in macchina per un’ora non è il modo migliore di chiudere la serata. Da Licata conviene prenotare la notte: arrivate quando volete con il codice d’ingresso e ripartite con calma la mattina dopo.",
        bullets: ["Check-in in autonomia con tastierino", "Cucina completa con forno, se volete cenare in suite", "Colazione in suite su richiesta"],
      },
      {
        title: "Un weekend sulla costa agrigentina",
        body: "Da Licata si percorre la costa verso ovest. La Valle dei Templi è vicina e la Scala dei Turchi è a pochi minuti da Porto Empedocle. Fate una tappa di giorno e la sera rientrate in suite: è l’itinerario che consigliamo più spesso.",
      },
      {
        title: "Passion o Infinity?",
        body: "Passion (55 m²) è un unico ambiente intimo, con letto, jacuzzi e sauna vicini. Infinity (77 m²) ha più spazio, con living e cucina separati: è la scelta giusta se vi fermate più di una notte.",
      },
    ],
    faqs: [
      { q: "Quanto ci vuole da Licata?", a: "Circa 55 minuti in auto lungo la SS115, traffico permettendo." },
      { q: "Posso arrivare tardi?", a: "Sì: l’ingresso è con codice. Concordate l’orario indicativo quando prenotate." },
      { q: "Quanto costa?", a: `La notte parte da €${P} e comprende un aperitivo di benvenuto con tagliere e prosecco.` },
    ],
  },
  {
    slug: "spa-privata-vicino-sciacca",
    city: "Sciacca",
    driveTime: "circa 1 ora",
    primaryKeyword: "spa privata Sciacca",
    title: "Spa privata vicino Sciacca",
    metaTitle: "Spa privata vicino Sciacca: suite con jacuzzi e sauna | Euphoria",
    metaDescription:
      "Da Sciacca in circa un’ora, passando per la Scala dei Turchi: suite a Porto Empedocle con jacuzzi e sauna ad uso esclusivo. Da €150 a notte, aperitivo incluso.",
    ogTitle: "Da Sciacca a una spa privata, con la Scala dei Turchi lungo la strada",
    ogDescription: "Jacuzzi e sauna solo vostre, cucina completa, prosecco all’arrivo.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "passion",
    relatedBlogSlugs: ["weekend-scala-dei-turchi-suite-spa", "suite-spa-sicilia-jacuzzi-sauna-privata"],
    hero: {
      eyebrow: "Da Sciacca · circa 1 ora",
      h1: "Spa privata vicino Sciacca, con la Scala dei Turchi lungo la strada.",
      sub: `Un’ora di SS115 verso est: passate da Ribera e Siculiana e arrivate a Porto Empedocle. Jacuzzi e sauna private, da €${P} a notte.`,
      image: passionImg,
    },
    blocks: [
      {
        title: "Il percorso è già metà della serata",
        body: "Da Sciacca si va verso est sulla statale costiera. Poco prima di Porto Empedocle c’è Realmonte, con la Scala dei Turchi: fermatevi al tramonto e poi proseguite. In pochi minuti siete in suite.",
        bullets: ["Sosta consigliata: Scala dei Turchi (Realmonte)", "Arrivo in autonomia con codice d’ingresso", "Aperitivo con prosecco già pronto in suite"],
      },
      {
        title: "Benessere senza condividerlo con nessuno",
        body: "In una spa tradizionale si condividono vasche, orari e spogliatoi. Qui jacuzzi e sauna sono dentro la suite e sono soltanto vostre, per tutta la notte. Nessuno entra, nessuno vi chiede di liberare il posto.",
      },
      {
        title: "Notte o weekend",
        body: "Da Sciacca consigliamo almeno una notte. Se volete aggiungere la Valle dei Templi, due notti in Infinity vi lasciano più spazio e una cucina completa per non dipendere dagli orari dei ristoranti.",
      },
    ],
    faqs: [
      { q: "Quanto dista Euphoria da Sciacca?", a: "Circa un’ora in auto lungo la SS115, verso Agrigento." },
      { q: "La Scala dei Turchi è sulla strada?", a: "Sì, è a Realmonte, pochi minuti prima di Porto Empedocle venendo da Sciacca." },
      { q: "Si può cucinare in suite?", a: "Sì: entrambe le suite hanno una cucina completa con forno." },
    ],
  },
  {
    slug: "spa-privata-vicino-canicatti",
    city: "Canicattì",
    driveTime: "circa 45 minuti",
    primaryKeyword: "spa privata Canicattì",
    title: "Spa privata vicino Canicattì",
    metaTitle: "Spa privata vicino Canicattì: suite con jacuzzi e sauna | Euphoria",
    metaDescription:
      "Da Canicattì in circa 45 minuti: suite con jacuzzi e sauna private a Porto Empedocle. Day use 3 ore da €90, notte da €150 con aperitivo e prosecco.",
    ogTitle: "Da Canicattì a una spa tutta vostra, vicino al mare",
    ogDescription: "Day use o una notte: jacuzzi, sauna, aperitivo. Porta chiusa, nessun altro.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["spa-privata-agrigento-dove-andare", "regalo-spa-privata-agrigento"],
    hero: {
      eyebrow: "Da Canicattì · circa 45 minuti",
      h1: "Spa privata vicino Canicattì: dall’entroterra al mare, in suite.",
      sub: `In circa 45 minuti siete a Porto Empedocle, a due passi dal mare. Jacuzzi e sauna private, day use da €90 o una notte da €${P}.`,
      image: infinityImg,
    },
    blocks: [
      {
        title: "Una serata al mare, senza la confusione del mare",
        body: "Da Canicattì, “andare giù” vuol dire spesso traffico e spiagge piene. Una suite con spa privata vi dà il mare a portata di mano e una porta da chiudere quando volete stare tranquilli. D’inverno è ancora meglio: sauna e jacuzzi calda mentre fuori fa freddo.",
      },
      {
        title: "Day use o notte: come scegliere",
        body: "Per un pomeriggio o una serata, il day use di 3 ore (€90) è sufficiente. Per un anniversario, un compleanno o se non volete guidare dopo il prosecco, scegliete la notte: si entra con codice e si riparte con calma.",
        bullets: ["Day use: 3 ore tra le 10 e le 22", `Notte: da €${P}, aperitivo e prosecco inclusi`, "Pacchetto romantico essenziale da €10"],
      },
      {
        title: "Come arrivare",
        body: "Si scende verso Agrigento e si prosegue fino a Porto Empedocle. L’indirizzo è Via Marullo 2. Controllate i tempi su Maps prima di partire.",
      },
    ],
    faqs: [
      { q: "Quanto dista da Canicattì?", a: "Circa 45 minuti in auto, via Agrigento." },
      { q: "C’è una formula di poche ore?", a: "Sì, il day use: 3 ore a €90 con aperitivo incluso." },
      { q: "Si può regalare?", a: "Sì: con il voucher regalo, da €90 e valido 12 mesi." },
    ],
  },
  {
    slug: "spa-privata-vicino-caltanissetta",
    city: "Caltanissetta",
    driveTime: "circa 1 ora",
    primaryKeyword: "spa privata Caltanissetta",
    title: "Spa privata vicino Caltanissetta",
    metaTitle: "Spa privata vicino Caltanissetta: jacuzzi e sauna | Euphoria",
    metaDescription:
      "Da Caltanissetta in circa un’ora sulla SS640: suite con jacuzzi e sauna private a Porto Empedocle, vicino Valle dei Templi. Da €150 a notte, prosecco incluso.",
    ogTitle: "Da Caltanissetta al mare: una suite con spa privata",
    ogDescription: "Un’ora sulla Strada degli Scrittori e la notte è solo vostra.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["weekend-romantico-agrigento-itinerario-sera-notte", "dove-alloggiare-agrigento-coppia"],
    hero: {
      eyebrow: "Da Caltanissetta · circa 1 ora",
      h1: "Spa privata vicino Caltanissetta: un’ora e siete al mare.",
      sub: `Si arriva con la SS640, la Strada degli Scrittori, fino ad Agrigento e poi a Porto Empedocle. Jacuzzi e sauna private, da €${P} a notte.`,
      image: infinityBed,
    },
    blocks: [
      {
        title: "Il weekend fuori città più semplice da organizzare",
        body: "Da Caltanissetta il mare è a un’ora di superstrada. Partite il sabato pomeriggio, visitate la Valle dei Templi, che si trova lungo la strada, e la sera chiudete la porta della suite. La domenica mattina siete ancora a pochi minuti dalla costa.",
        bullets: ["Valle dei Templi lungo il percorso", "Scala dei Turchi a pochi minuti dalla suite", "Rientro comodo la domenica"],
      },
      {
        title: "Perché una suite e non un centro benessere",
        body: "Nei centri benessere ci sono orari, turni e altre persone. In suite jacuzzi e sauna sono vostre per tutta la notte, con cucina completa, Netflix e l’aperitivo che vi aspetta all’arrivo.",
      },
      {
        title: "Quale suite scegliere",
        body: "Se volete stare vicini e in un ambiente raccolto, scegliete Passion (55 m²). Se volete più spazio, con living e cucina separati, Infinity (77 m²) è la più adatta per due notti.",
      },
    ],
    faqs: [
      { q: "Quanto dista Euphoria da Caltanissetta?", a: "Circa un’ora in auto, via SS640 e Agrigento." },
      { q: "Si può arrivare la sera tardi?", a: "Sì: l’ingresso è con tastierino e codice personale. Comunicate l’orario indicativo." },
      { q: "Cosa è incluso?", a: noir.welcomeIncluded + ", jacuzzi e sauna private, cucina, Wi‑Fi e aria condizionata." },
    ],
  },
  {
    slug: "spa-privata-vicino-palermo",
    city: "Palermo",
    driveTime: "circa 2 ore",
    primaryKeyword: "spa privata Palermo weekend",
    title: "Weekend in spa privata da Palermo",
    metaTitle: "Weekend spa privata da Palermo: suite con jacuzzi | Euphoria",
    metaDescription:
      "Da Palermo in circa 2 ore: weekend in suite con jacuzzi e sauna private a Porto Empedocle, tra Valle dei Templi e Scala dei Turchi. Da €150 a notte.",
    ogTitle: "Da Palermo a una spa privata sul mare agrigentino",
    ogDescription: "Due ore di strada, un weekend che vale il viaggio: jacuzzi, sauna, Valle dei Templi.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["weekend-scala-dei-turchi-suite-spa", "weekend-romantico-agrigento-itinerario-sera-notte", "suite-spa-sicilia-jacuzzi-sauna-privata"],
    hero: {
      eyebrow: "Da Palermo · circa 2 ore",
      h1: "Weekend in spa privata da Palermo: due ore e il mondo resta fuori.",
      sub: `Con la Palermo–Agrigento arrivate a Porto Empedocle in circa 2 ore. Jacuzzi e sauna private, Valle dei Templi e Scala dei Turchi a due passi. Da €${P} a notte.`,
      image: infinityImg,
    },
    blocks: [
      {
        title: "Fuga dalla città, senza aereo",
        body: "Per chi vive a Palermo, un weekend romantico fuori spesso significa voli o lunghe trasferte. Porto Empedocle è a circa 2 ore di auto e vi porta in un altro mare, sulla costa sud. Partite il venerdì sera o il sabato mattina.",
        bullets: ["Sabato: Valle dei Templi, poi aperitivo in suite", "Sera: sauna, jacuzzi, cena in suite o fuori", "Domenica: Scala dei Turchi e rientro"],
      },
      {
        title: "Due notti in Infinity: la scelta di chi viene da lontano",
        body: "Se fate due ore di strada, una notte sola passa troppo in fretta. Infinity (77 m²) ha living, cucina completa e zona notte separata: ci si sistema come in un appartamento, con la spa privata a pochi passi.",
      },
      {
        title: "Prenotazione diretta",
        body: "Scriveteci su WhatsApp con le date: vi rispondiamo con disponibilità e prezzo esatto. Il check-in è autonomo, con codice d’ingresso, quindi potete arrivare quando la strada lo permette.",
      },
    ],
    faqs: [
      { q: "Quanto dista Euphoria da Palermo?", a: "Circa 2 ore in auto lungo la Palermo–Agrigento (SS121/SS189)." },
      { q: "Conviene una notte o due?", a: "Da Palermo consigliamo due notti: un giorno per la Valle dei Templi o la Scala dei Turchi e uno solo per voi." },
      { q: "Come si prenota?", a: "Su WhatsApp, oppure dalla pagina Prenota indicando le date." },
    ],
  },
];

export const SEASONAL_LANDINGS: SeoLanding[] = [
  {
    slug: "san-valentino-agrigento-suite-jacuzzi",
    price: { amount: 220, label: "San Valentino", unit: "coppia" },
    primaryKeyword: "San Valentino Agrigento suite jacuzzi",
    title: "San Valentino in suite con jacuzzi vicino ad Agrigento",
    metaTitle: "San Valentino 2027 ad Agrigento: suite con jacuzzi | Euphoria",
    metaDescription:
      "San Valentino 2027 in suite con jacuzzi e sauna private a Porto Empedocle: €220 a coppia. Sabato 13 febbraio è la notte più richiesta, prenota ora.",
    ogTitle: "San Valentino 2027: una suite, una jacuzzi, nessun altro",
    ogDescription: "Due sole suite a Porto Empedocle. San Valentino in suite: €220 a coppia.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["anniversario-sorpresa-romantica-jacuzzi", "suite-romantica-sicilia-cosa-conta-davvero"],
    hero: {
      eyebrow: "San Valentino 2027 · 13–14 febbraio",
      h1: "San Valentino in suite con jacuzzi, vicino ad Agrigento.",
      sub: "San Valentino in suite costa €220 a coppia. Nel 2027 cade di domenica, quindi la notte più richiesta sarà sabato 13 febbraio. Le suite sono soltanto due: Passion e Infinity.",
      image: passionImg,
    },
    blocks: [
      {
        title: "Perché prenotare adesso",
        body: "Euphoria ha due suite. Per il weekend del 13 e 14 febbraio significa due coppie a notte, non di più. Se avete già in mente la data, chiedete subito la disponibilità su WhatsApp: vi rispondiamo con il prezzo esatto.",
        bullets: ["Sabato 13 febbraio: la notte più richiesta", "Domenica 14: day use o notte", "Venerdì 12: alternativa con più disponibilità"],
      },
      {
        title: "Il prezzo di San Valentino: €220 a coppia",
        body: "La notte di San Valentino in suite costa €220 a coppia. Jacuzzi e sauna sono private, con l’aperitivo di benvenuto con tagliere e prosecco. Per dediche, fiori o altre sorprese, scriveteci prima dell’arrivo così prepariamo tutto insieme.",
      },
      {
        title: "Una serata intera senza uscire",
        body: "Il 14 febbraio i ristoranti sono pieni e i tavoli vanno prenotati con largo anticipo. In suite avete una cucina completa con forno, jacuzzi e sauna private e Netflix: potete cenare dentro e non dovervi preoccupare di niente.",
      },
    ],
    faqs: [
      { q: "Che giorno cade San Valentino nel 2027?", a: "Domenica 14 febbraio. La notte più richiesta è sabato 13." },
      { q: "Quanto costa San Valentino in suite?", a: "€220 a coppia per la notte di San Valentino, con jacuzzi e sauna private e aperitivo di benvenuto con prosecco." },
      { q: "Posso regalarlo a sorpresa?", a: "Sì, con un voucher regalo valido 12 mesi, oppure prenotando voi la data." },
    ],
  },
  {
    slug: "festa-della-mamma-spa-privata-sicilia",
    primaryKeyword: "festa della mamma regalo spa privata",
    title: "Festa della mamma: una spa privata da regalare",
    metaTitle: "Festa della mamma 2027: regalo spa privata in Sicilia | Euphoria",
    metaDescription:
      "Festa della mamma 2027 (9 maggio): regala 3 ore di spa privata con jacuzzi e sauna a Porto Empedocle. Day use da €90 per due, voucher valido 12 mesi.",
    ogTitle: "Per la festa della mamma: 3 ore solo per voi due",
    ogDescription: "Jacuzzi, sauna, aperitivo. Mamma e figlia, a porta chiusa.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "passion",
    relatedBlogSlugs: ["spa-privata-mamma-figlia-perche-funziona", "regalo-esperienza-spa-privata-piu-forte-di-oggetti"],
    hero: {
      eyebrow: "Festa della mamma · domenica 9 maggio 2027",
      h1: "Festa della mamma: regalale una spa privata (e vai con lei).",
      sub: "Tre ore di jacuzzi, sauna e aperitivo, soltanto per voi due. Day use da €90, oppure un voucher che potrà usare quando vuole entro 12 mesi.",
      image: jacuzziImg,
    },
    blocks: [
      {
        title: "Un regalo che si vive insieme",
        body: "Fiori e cioccolatini durano qualche giorno. Tre ore insieme senza telefono, in una spa che è solo vostra, si ricordano molto più a lungo. Il day use comprende jacuzzi e sauna private e l’aperitivo di benvenuto.",
        bullets: ["Day use 3 ore: €90 per due persone", "Fascia oraria a scelta tra le 10 e le 22", "Voucher regalo valido 12 mesi"],
      },
      {
        title: "Se la data non va bene, regalate il voucher",
        body: "Il 9 maggio può essere già pieno di impegni familiari. Con il voucher la mamma sceglie lei quando venire: lo personalizzate con una dedica e lo ricevete su WhatsApp.",
      },
      {
        title: "Mamma e figlia, ma non solo",
        body: "Funziona anche tra sorelle, con la suocera o con la nonna, se se la sente. Le suite non hanno spazi condivisi, quindi nessuno vi disturba e nessuno vi guarda.",
      },
    ],
    faqs: [
      { q: "Quando è la festa della mamma nel 2027?", a: "Domenica 9 maggio 2027." },
      { q: "Quanto costa il day use?", a: "€90 per 3 ore, per due persone, con aperitivo incluso." },
      { q: "Il voucher ha una scadenza?", a: "È valido 12 mesi dall’emissione." },
    ],
  },
  {
    slug: "regalo-natale-coppia-spa-privata-sicilia",
    primaryKeyword: "regalo di Natale coppia spa",
    title: "Regalo di Natale: un’esperienza in spa privata",
    metaTitle: "Regalo di Natale per coppia: voucher spa privata | Euphoria",
    metaDescription:
      "Idea regalo di Natale per lei, per lui o per una coppia: voucher Euphoria con jacuzzi e sauna private a Porto Empedocle. Da €90, valido 12 mesi, arriva su WhatsApp.",
    ogTitle: "Sotto l’albero, una notte che non sta in una scatola",
    ogDescription: "Voucher regalo Euphoria da €90. Personalizzato, valido 12 mesi, pronto in pochi minuti.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["regalo-esperienza-spa-privata-piu-forte-di-oggetti", "regalo-spa-privata-agrigento"],
    hero: {
      eyebrow: "Natale · idea regalo last minute",
      h1: "Regalo di Natale per la coppia: una notte in spa privata.",
      sub: "Il voucher Euphoria arriva su WhatsApp in pochi minuti, con la vostra dedica. Parte da €90, vale 12 mesi e funziona anche come regalo dell’ultimo giorno.",
      image: infinityImg,
    },
    blocks: [
      {
        title: "Le tre formule da mettere sotto l’albero",
        body: "Scegliete in base al budget e a chi lo riceve. Ogni formula include jacuzzi e sauna private e l’aperitivo di benvenuto.",
        bullets: ["Small, €90: day use di 3 ore", "Medium, €150: una notte in Passion", "Large, €170: una notte in Infinity con pacchetto Romantic"],
      },
      {
        title: "Last minute? Nessun problema",
        body: "Il voucher è digitale: non c’è da aspettare una spedizione. Scriveteci l’importo e la dedica, e lo ricevete pronto da stampare o da inoltrare. Chi lo riceve sceglie poi la data entro 12 mesi.",
      },
      {
        title: "Per chi è adatto",
        body: "Per il partner, per i genitori, per una coppia di amici che si sposa, per chi “ha già tutto”. Un’esperienza è difficile da sbagliare: non c’è una taglia da indovinare né un oggetto da cambiare.",
      },
    ],
    faqs: [
      { q: "Quanto tempo serve per ricevere il voucher?", a: "Pochi minuti su WhatsApp, quindi va bene anche il 24 dicembre." },
      { q: "Quanto dura la validità?", a: "12 mesi dall’emissione." },
      { q: "Chi lo riceve può scegliere la suite?", a: "Sì: Passion o Infinity, in base alla formula e alla disponibilità." },
    ],
  },
  {
    slug: "capodanno-romantico-agrigento-suite",
    primaryKeyword: "capodanno romantico Agrigento",
    title: "Capodanno romantico in suite vicino ad Agrigento",
    metaTitle: "Capodanno romantico ad Agrigento: suite con jacuzzi | Euphoria",
    metaDescription:
      "Capodanno in due, lontano dalla folla: suite con jacuzzi e sauna private a Porto Empedocle, vicino Agrigento. Cucina completa per il cenone. Chiedi disponibilità.",
    ogTitle: "Mezzanotte in jacuzzi. Solo voi due.",
    ogDescription: "Capodanno in suite a Porto Empedocle: niente veglioni, niente folla.",
    dateModifiedISO: UPDATED,
    suggestedSuite: "infinity",
    relatedBlogSlugs: ["cosa-fare-porto-empedocle-coppia-sera", "suite-romantica-sicilia-cosa-conta-davvero"],
    hero: {
      eyebrow: "31 dicembre · Capodanno in due",
      h1: "Capodanno romantico vicino ad Agrigento, in jacuzzi.",
      sub: "Niente veglione, niente folla e niente rientro in macchina alle tre di notte. Una suite con jacuzzi e sauna private, la cucina per il cenone e il brindisi a mezzanotte solo per voi due.",
      image: infinityBed,
    },
    blocks: [
      {
        title: "Il cenone lo fate voi (o lo portate)",
        body: "Infinity ha una cucina completa con forno e un living dove apparecchiare. Passion ha una cucina con forno nello stesso ambiente della jacuzzi. Potete cucinare voi o portare piatti già pronti: la serata la gestite come volete.",
      },
      {
        title: "Disponibilità e prezzo per il 31",
        body: "Il 31 dicembre è una data speciale: scriveteci su WhatsApp per conoscere disponibilità e prezzo. L’aperitivo con tagliere e prosecco all’arrivo è incluso come in ogni pernottamento.",
        bullets: ["Due suite: Passion e Infinity", "Check-in con codice, arrivo all’orario che preferite", "Allestimento romantico su richiesta"],
      },
      {
        title: "Il primo gennaio",
        body: "Il primo gennaio potete svegliarvi con calma e fare una passeggiata sul mare di Porto Empedocle o alla Scala dei Turchi, che d’inverno è molto meno affollata.",
      },
    ],
    faqs: [
      { q: "Avete disponibilità per Capodanno?", a: "Scriveteci su WhatsApp: vi rispondiamo con disponibilità e prezzo per il 31 dicembre." },
      { q: "Si può cucinare il cenone?", a: "Sì, entrambe le suite hanno una cucina completa con forno." },
      { q: "È possibile un allestimento speciale?", a: "Sì, su richiesta: il pacchetto essenziale parte da €10. Per altre idee, scriveteci prima." },
    ],
  },
];
