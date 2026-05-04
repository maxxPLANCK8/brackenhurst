import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brackenhurst Conferences & Retreats | Limuru, Kenya",
  description:
    "A premier nature retreat and conference centre nestled in the lush highlands of Limuru, Kenya. Escape, reconnect, and inspire.",
  keywords: ["Brackenhurst", "Kenya", "conference centre", "retreat", "Limuru", "hotel"],
  openGraph: {
    title: "Brackenhurst Conferences & Retreats",
    description: "Where nature meets excellence — Kenya's premier retreat and conference destination.",
    siteName: "Brackenhurst",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
