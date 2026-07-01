import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pampa-imoveis.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pampa Imóveis — Pelotas e região",
    template: "%s | Pampa Imóveis",
  },
  description:
    "Imóveis para venda e aluguel em Pelotas, Canguçu e região. Casas, apartamentos, terrenos e salas comerciais.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Pampa Imóveis — Pelotas e região",
    description:
      "Catálogo de imóveis para venda e aluguel em Pelotas, Canguçu e região.",
    url: "/",
    siteName: "Pampa Imóveis",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pampa Imóveis — Pelotas e região",
    description:
      "Imóveis para venda e aluguel em Pelotas, Canguçu e região.",
  },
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
