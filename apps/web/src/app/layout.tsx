import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import { generateCssVariables } from "@helu/ui";
import "./globals.css";

// v3 (MASTER §5): una sola familia, Inter. El eje `opsz` da Inter Display (opsz 32) en
// títulos y números grandes. `--font-inter` lo consumen las variables `--font-*` de @helu/ui.
const inter = Inter({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Helu — Gestión Médica Inteligente",
  description:
    "Gestiona tus documentos médicos, citas, medicamentos y más con Helu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: generateCssVariables() }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
