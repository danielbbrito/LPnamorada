import type { Metadata } from "next";
import { Allura, Figtree, Gloock } from "next/font/google";
import "./globals.css";

const gloock = Gloock({ subsets: ["latin"], weight: "400", variable: "--font-gloock", display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-figtree", display: "swap" });
const allura = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap" });

export const metadata: Metadata = {
  title: "Ana Clara Nóbrega, psicóloga | Comportamento alimentar e TCC",
  icons: { icon: "/marca/icon.svg" },
  description:
    "Psicóloga em comportamento alimentar e Terapia Cognitivo-Comportamental. Atendimento online com Ana Clara de Azevedo Nóbrega.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${gloock.variable} ${figtree.variable} ${allura.variable}`}>
      <body>{children}</body>
    </html>
  );
}
