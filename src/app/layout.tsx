import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ClientAnalytics } from "@/components/analytics/client-analytics";
import { VercelAnalytics } from "@/components/analytics/vercel-analytics";
import { noir } from "@/lib/noir";
import { openGraphImage, socialImages } from "@/lib/social";
import { BRAND_NAME, jsonLdScript, siteGraph } from "@/lib/schema";

const noirDisplay = Bodoni_Moda({
  variable: "--font-noir-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const noirUI = Manrope({
  variable: "--font-noir-ui",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
  fallback: ["Inter", "system-ui", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(noir.siteUrl),
  title: {
    default: "Suite con SPA privata a Porto Empedocle | Euphoria",
    // I title delle pagine includono già il brand (vedi brandTitle in lib/schema):
    // niente suffisso automatico, così evitiamo "| Euphoria — Euphoria".
    template: "%s",
  },
  description:
    "Due suite romantiche con jacuzzi e sauna private a Porto Empedocle, vicino Agrigento e Scala dei Turchi. Self check-in, cucina, Netflix e aperitivo con prosecco. Da 150€ a coppia.",
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME, url: noir.siteUrl }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  category: "travel",
  keywords: [
    "Euphoria Luxury Suite",
    "spa privata Porto Empedocle",
    "suite con jacuzzi Agrigento",
    "suite con sauna Sicilia",
    "suite romantica Agrigento",
    "jacuzzi privata in camera",
    "weekend romantico Sicilia",
    "day use spa Agrigento",
    "Scala dei Turchi",
    "Valle dei Templi",
  ],
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, address: true, email: true },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: noir.name,
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: BRAND_NAME,
    locale: "it_IT",
    title: "Suite con SPA privata a Porto Empedocle | Euphoria",
    description:
      "Suite romantiche vicino Agrigento con jacuzzi e sauna ad uso esclusivo, self check-in e aperitivo incluso. Da 150€ a coppia.",
    images: [openGraphImage(socialImages.home, "Euphoria Luxury Suite con SPA privata")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suite con SPA privata a Porto Empedocle | Euphoria",
    description:
      "Due suite romantiche vicino Agrigento con jacuzzi, sauna e privacy totale.",
    images: [socialImages.home],
  },
  verification: {
    // Incolla qui i codici quando colleghi Search Console / Bing Webmaster Tools
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  other: {
    "geo.region": "IT-AG",
    "geo.placename": "Porto Empedocle",
    "msapplication-TileColor": "#05060a",
    "msapplication-TileImage": "/android-chrome-192x192.png",
  },
};

export const viewport = {
  themeColor: "#060309",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={`${noirDisplay.variable} ${noirUI.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <script
          type="application/ld+json"
          id="euphoria-site-graph"
          dangerouslySetInnerHTML={jsonLdScript(siteGraph())}
        />
        <Script id="reveal-init" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js-reveal');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js-reveal')},4000);`}
        </Script>
        <Script id="data-layer-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];`}
        </Script>
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}', { send_page_view: false });`}
            </Script>
          </>
        ) : null}
        <SmoothScroll>
          <ClientAnalytics />
          {children}
        </SmoothScroll>
        <VercelAnalytics />
      </body>
    </html>
  );
}
