import type { Metadata } from "next";
import { Belleza, Manrope } from "next/font/google";
import "./globals.css";

// The portfolio sets titles in Belleza and text in Telegraf. Telegraf needs a paid web licence, so Manrope stands in for it.
const belleza = Belleza({ subsets: ["latin"], weight: "400", variable: "--font-belleza", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Ana Clara Nóbrega, psicóloga | Comportamento alimentar e Terapia Cognitivo-Comportamental",
  icons: { icon: "/marca/icon.svg" },
  description:
    "Psicóloga em comportamento alimentar e Terapia Cognitivo-Comportamental. Atendimento online com Ana Clara de Azevedo Nóbrega.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${belleza.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
