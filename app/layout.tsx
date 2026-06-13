import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vinícius Júnior",
  description: "Le parcours exceptionnel de Vinícius Júnior",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
