import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEDVision PRO | Gestão comercial e técnica para projetos de LED",
  description:
    "Centralize clientes, configurações, simulações, propostas e follow-ups em um fluxo criado para o mercado de painéis de LED.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
