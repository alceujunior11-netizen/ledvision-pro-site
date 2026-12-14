import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEDVision PRO | Proposta de painel de LED com a marca da sua empresa",
  description:
    "Configuração técnica, simulação na fachada, viabilidade e proposta em PDF com o logotipo da sua empresa. Para distribuidores, revendas e integradores de painel de LED.",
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
