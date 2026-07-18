import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zona Ban Semarang - E-Commerce & Marketplace Ban Motor Premium",
  description: "Pusat belanja ban motor premium Semarang. Dapatkan ban original Maxxis, Michelin, Pirelli, FDR, IRC dengan sistem pembayaran QRIS, Virtual Account, dan booking pemasangan profesional.",
  keywords: "Zona Ban Semarang, Ban Motor Semarang, Toko Ban Motor, E-commerce Ban Motor, Velg Motor, Maxxis, Pirelli, Michelin, FDR",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans bg-white antialiased`}>
        <AppContextProvider>
          {children}
        </AppContextProvider>
      </body>
    </html>
  );
}
