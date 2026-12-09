import type { Metadata } from "next";
import { Archivo_Black, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

// Heavy display face for headings, light serif only for the loader's
// wordmark, and a clean sans for everything else.
const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin"],
  weight: "400",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Layers — Cake, built the slow way",
  description:
    "Six layers of sponge and cream, stacked by hand every morning. Order whole cakes and slices from Layers Cake Bakery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${cormorant.variable} ${manrope.variable}`}
    >
      <head>
        {/* Start the hero's first frame with the document rather than after
            the JS bundle parses. The media queries mirror SMALL_SCREEN_QUERY
            in lib/frames.ts, so a phone preloads the small set it will
            actually use. */}
        <link
          rel="preload"
          as="image"
          href="/frames/frame-001.webp"
          type="image/webp"
          media="(min-width: 821px)"
        />
        <link
          rel="preload"
          as="image"
          href="/frames-mobile/frame-001.webp"
          type="image/webp"
          media="(max-width: 820px)"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
