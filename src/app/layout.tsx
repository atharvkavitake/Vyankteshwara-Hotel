import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vyankteshwara Hotel | Premium Chinese Specialty Restaurant in Rajarampuri, Kolhapur",
  description: "Experience the authentic Chinese taste loved by Kolhapur. Enjoy fresh ingredients, a clean kitchen, family-friendly dining, and quick service at Vyankteshwara Hotel.",
  keywords: [
    "Vyankteshwara Hotel",
    "Chinese Restaurant Kolhapur",
    "Rajarampuri Hotel",
    "Chinese Food Kolhapur",
    "Best Chinese Restaurant Kolhapur",
    "Chicken Lollipop Kolhapur",
    "Egg Rice Kolhapur",
  ],
  authors: [{ name: "Vyankteshwara Hotel" }],
  openGraph: {
    title: "Vyankteshwara Hotel | Premium Chinese Restaurant in Kolhapur",
    description: "Authentic Chinese taste loved by Kolhapur. Fresh ingredients, clean kitchen, family friendly.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable} scroll-smooth`} data-theme="light">
      <body className="font-sans bg-cream text-dark-gray antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
