import type { Metadata } from "next";
import { DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Discover Goa — Must-Visit Tourist Spots in India's Tropical Paradise",
  description:
    "Explore Goa's best beaches, historical sites, nature spots, cultural experiences, adventure activities, and vibrant nightlife. Your complete guide to India's ultimate tropical paradise.",
  keywords: [
    "Goa",
    "tourism",
    "beaches",
    "India",
    "travel",
    "Calangute",
    "Baga",
    "Anjuna",
    "Fort Aguada",
    "Dudhsagar",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${dmSans.variable} ${spaceMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
