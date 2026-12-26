import "@fontsource-variable/dm-sans";
import "@fontsource/anton/latin-400.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/caveat/latin-700.css";
import "./style.css";
import "./community.css";
export const metadata = {
  title: "Villa Burguer • Cardápio | Montalvânia, MG",
  description:
    "Hambúrgueres artesanais e defumados, picanha na pedra, batatas, tilápia, bebidas, petit gâteau e sorvetes da Villa Burguer. Conheça o Espaço Villa Kids em Montalvânia.",
  icons: { icon: "/vb.webp" },
  robots: { index: false, follow: false },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
