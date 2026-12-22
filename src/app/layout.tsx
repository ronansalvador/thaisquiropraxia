import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { site } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | " + site.name },
  description: site.description,
  robots: { index: site.isLive, follow: site.isLive },
  ...(site.isLive ? { alternates: { canonical: "/" } } : {}),
  openGraph: { type: "website", locale: "pt_BR", siteName: site.name, title: site.title, description: site.description, images: [{ url: site.assets.logo, width: 1080, height: 1080, alt: site.name }] },
  twitter: { card: "summary", title: site.title, description: site.description, images: [site.assets.logo] },
  icons: { icon: site.assets.logo },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="pt-BR"><body>
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-3 focus:text-white">Pular para o conteúdo</a>
    <Header />
    {children}
    <Footer />
  </body></html>;
}
