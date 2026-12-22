import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IM_Fell_Double_Pica } from "next/font/google";
import { getWork, order, site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const fell = IM_Fell_Double_Pica({ variable: "--fell", weight: "400", style: ["normal", "italic"], subsets: ["latin"] });
const sans = Hanken_Grotesk({ variable: "--sans", subsets: ["latin"] });

const title = "Elisha Nyong, painter in Lagos";
const description =
  "Paintings and drawings by Elisha Nyong. Black figuration in baroque light: oils on linen, watercolour, graphite and charcoal, made in Lagos, Nigeria.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0e1512" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "elishanyong",
  jobTitle: "Visual artist",
  url: site.url,
  sameAs: [site.instagram],
  workLocation: { "@type": "Place", name: site.place },
  subjectOf: order.map((id) => {
    const w = getWork(id);
    return { "@type": "VisualArtwork", name: w.title, artMedium: w.medium, dateCreated: w.year, image: site.url + w.views[0].src };
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fell.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
