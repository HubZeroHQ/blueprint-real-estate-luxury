import "./globals.css";

import { Cormorant_Garamond, Jost } from "next/font/google";

import { metadata } from "@/config/metadata";
import { site } from "@/config/site";
import { AppProvider } from "@/providers/AppProvider";
import { JsonLd } from "@/components/shared/JsonLd";
import { SkipLink } from "@/components/shared/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { realEstateAgentJsonLd, websiteJsonLd } from "@/seo/jsonLd";

/**
 * Two families, and no more.
 *
 * Cormorant Garamond carries every display line — a light, high-contrast
 * serif that reads as a printed monograph when it is given room. Jost handles
 * everything that must simply be read; its geometry is the typographic
 * equivalent of the architecture the practice builds.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export { metadata };

export const viewport = {
  themeColor: site.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={site.editorial.htmlLang}
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <head>
        <JsonLd data={[realEstateAgentJsonLd(), websiteJsonLd()]} />
      </head>
      <body>
        <SkipLink />

        <AppProvider>
          <Header />

          {children}

          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
