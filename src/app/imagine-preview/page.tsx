import type { Metadata } from "next";
import { ImagineSection } from "@/components/sections/imagine-section";

// Pagina di servizio: non deve competere con la home nei risultati.
export const metadata: Metadata = {
  title: "Anteprima Imagine",
  robots: { index: false, follow: false },
};

export default function ImaginePreviewPage() {
  return <ImagineSection />;
}
