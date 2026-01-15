import type { Metadata } from "next";
import "./globals.css";
import Navigation from "./components/Navigation";
import CookieConsent from "./components/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL('https://fyziology.sk'),
  title: "Fyziology | Mobilná fyzioterapia Bratislava",
  description: "Fyziology je moderná a dynamická firma, ktorej cieľom je pomáhať klientom dosiahnuť ich maximálny potenciál v oblasti pohybu a zdravia, a to pomocou mobilnej fyzioterapie v Bratislave a okolí.",
  keywords: "fyzioterapia, fyzioterapia bratislava, domáca fyzioterapia, domaca fyzioterapia, mobilná fyzioterapia, mobilna fyzioterapia, masáže bratislava, masaze bratislava, bankovanie bratislava, rehabilitácia, rehabilitacia, ambulantná fyzioterapia, ambulantna fyzioterapia, fyzioterapeut bratislava",
  robots: "index, follow",
  openGraph: {
    title: "Fyziology | Mobilná fyzioterapia Bratislava",
    description: "Fyziology je moderná a dynamická firma, ktorej cieľom je pomáhať klientom dosiahnuť ich maximálny potenciál v oblasti pohybu a zdravia, a to pomocou mobilnej fyzioterapie v Bratislave a okolí.",
    type: "website",
    locale: "sk_SK",
    siteName: "Fyziology",
    images: [
      {
        url: "/assets/images/logo.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fyziology | Mobilná fyzioterapia Bratislava",
    description: "Fyziology je moderná a dynamická firma, ktorej cieľom je pomáhať klientom dosiahnuť ich maximálny potenciál v oblasti pohybu a zdravia, a to pomocou mobilnej fyzioterapie v Bratislave a okolí.",
    images: ["/assets/images/logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sk">
      <head>
        <link rel="canonical" href="https://fyziology.sk" />
        <meta name="apple-mobile-web-app-title" content="Fyziology" />
      </head>
      <body>
        <div className="page">
          <Navigation />
          {children}
          <CookieConsent />
        </div>
      </body>
    </html>
  );
}
