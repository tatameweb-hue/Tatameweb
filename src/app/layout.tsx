import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-var.woff2",
  variable: "--font-inter",
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
});

const montserrat = localFont({
  src: "./fonts/montserrat-var.woff2",
  variable: "--font-montserrat",
  display: "swap",
  fallback: [
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tatameweb.com.br"),
  title:
    "Sistema para Academia de Artes Marciais | Gestão Completa - Tatameweb",
  description:
    "O sistema de gestão nº1 para academias de Jiu-Jitsu, MMA e Muay Thai. Controle mensalidades, alunos, graduações e acesso do seu tatame. Teste grátis por 14 dias.",
  keywords: [
    "sistema para academia de artes marciais",
    "software de gestão para jiu-jitsu",
    "controle de mensalidade para tatame",
    "gestão de alunos MMA",
    "sistema para academia de luta",
    "software para academia de muay thai",
    "controle de graduação jiu-jitsu",
    "gestão de academia de artes marciais",
    "sistema de controle de acesso academia",
  ],
  authors: [{ name: "Tatameweb" }],
  creator: "Tatameweb",
  publisher: "Tatameweb",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://tatameweb.com.br",
    siteName: "Tatameweb",
    title:
      "Sistema para Academia de Artes Marciais | Gestão Completa - Tatameweb",
    description:
      "O sistema de gestão nº1 para academias de Jiu-Jitsu, MMA e Muay Thai. Controle mensalidades, alunos, graduações e acesso do seu tatame.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tatameweb - Sistema de Gestão para Academias de Artes Marciais",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sistema para Academia de Artes Marciais | Gestão Completa - Tatameweb",
    description:
      "O sistema de gestão nº1 para academias de Jiu-Jitsu, MMA e Muay Thai. Controle mensalidades, alunos, graduações e acesso do seu tatame.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://tatameweb.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${montserrat.variable} scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
