import type { Metadata, Viewport } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Joe Tech | Tecnologia, Games e Assistência Técnica em Erechim/RS",
  description:
    "A melhor loja de informática, PC Gamer, acessórios de tecnologia e assistência técnica especializada de Erechim, RS. Conheça nossas duas lojas!",
  keywords: [
    "Joe Tech Erechim",
    "loja gamer Erechim",
    "informática Erechim",
    "assistência técnica Erechim",
    "PC Gamer Erechim",
    "videogames Erechim",
    "acessórios gamer Erechim",
    "manutenção de computadores Erechim",
    "loja de informática Erechim",
  ],
  authors: [{ name: "Joe Tech" }],
  robots: "index, follow",
  openGraph: {
    title: "Joe Tech | Tecnologia, Games e Assistência Técnica em Erechim/RS",
    description:
      "A melhor loja de informática, PC Gamer, acessórios de tecnologia e assistência técnica especializada de Erechim, RS. Conheça nossas duas lojas!",
    type: "website",
    locale: "pt_BR",
    siteName: "Joe Tech",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness JSON-LD structure for the two locations
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Joe Tech",
    "description": "Empresa de tecnologia, informática, games e assistência técnica localizada em Erechim, RS.",
    "telephone": "+555421065406",
    "priceRange": "$$",
    "image": "/logo-og.png", // Fallback metadata image
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "Av. Sete de Setembro, 1200 - Sala 40 - Subsolo, Fátima (Master Sonda Shopping)",
        "addressLocality": "Erechim",
        "addressRegion": "RS",
        "postalCode": "99709-290",
        "addressCountry": "BR"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Rua Pedro Álvares Cabral, 263, Centro",
        "addressLocality": "Erechim",
        "addressRegion": "RS",
        "postalCode": "99700-296",
        "addressCountry": "BR"
      }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -27.634,
      "longitude": -52.274
    }
  };

  return (
    <html lang="pt-BR" className={cn("scroll-smooth", "font-sans", geist.variable)}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
