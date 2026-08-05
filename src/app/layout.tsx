import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { ptBR } from "@clerk/localizations";
import { Archivo, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/store/shop-store";
import { SiteShell } from "@/components/layout/site-shell";

const archivo = Archivo({
  variable: "--font-body",
  subsets: ["latin"],
});
const display = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "IMPACT — Streetwear & Skate", template: "%s | IMPACT" },
  description: "Curadoria demonstrativa de streetwear, skatewear, tênis e acessórios. Impact your style.",
  openGraph: { title: "IMPACT — Streetwear & Skate", description: "Impact your style.", type: "website", locale: "pt_BR" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${display.variable} h-full antialiased`}
    >
      <body><ClerkProvider dynamic localization={ptBR} signInUrl="/sign-in" signUpUrl="/sign-up"><ShopProvider><SiteShell>{children}</SiteShell></ShopProvider></ClerkProvider></body>
    </html>
  );
}
