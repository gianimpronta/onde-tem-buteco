import type { Metadata } from "next";
import { Familjen_Grotesk, Inter_Tight, DM_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { RastreioPaginas } from "@/components/rastreio/rastreio-paginas";
import "./globals.css";

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "https://onde-tem-buteco.vercel.app"),
  title: {
    default: "Onde Tem Buteco",
    template: "%s | Onde Tem Buteco",
  },
  description:
    "Encontre os butecos participantes do Comida di Buteco em um mapa interativo, com filtros por cidade e bairro.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Onde Tem Buteco",
    description:
      "Encontre os butecos participantes do Comida di Buteco em um mapa interativo, com filtros por cidade e bairro.",
    url: "/",
    siteName: "Onde Tem Buteco",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Onde Tem Buteco",
    description:
      "Encontre os butecos participantes do Comida di Buteco em um mapa interativo, com filtros por cidade e bairro.",
  },
};

const themeScript = `
  try {
    var t = localStorage.getItem('theme');
    var p = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && p)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${familjenGrotesk.variable} ${interTight.variable} ${dmMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-script" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink font-body">
        {children}
        <Suspense fallback={null}>
          <RastreioPaginas />
        </Suspense>
      </body>
    </html>
  );
}
