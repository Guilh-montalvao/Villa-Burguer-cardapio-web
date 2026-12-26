import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/caveat/latin-700.css";
import "./style.css";
import "./community.css";
const title = "Villa Burguer • Cardápio | Montalvânia, MG";
const description =
  "Hambúrgueres artesanais e defumados, picanha na pedra, batatas, tilápia, bebidas, petit gâteau e sorvetes da Villa Burguer. Conheça o Espaço Villa Kids em Montalvânia.";
export const metadata: Metadata = {
  metadataBase: new URL("https://villa-burguer-nine.vercel.app"),
  title,
  description,
  icons: { icon: "/vb.webp" },
  robots: { index: false, follow: false },
  openGraph: {
    title,
    description,
    url: "https://villa-burguer-nine.vercel.app/",
    siteName: "Villa Burguer",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Villa Burguer em Montalvânia, MG — Hambúrgueres artesanais, porções e sobremesas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg?v=2"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
