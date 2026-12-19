import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: {
    default: "Village Kotas & Chips | Proper kota, proper flavour",
    template: "%s | Village Kotas & Chips"
  },
  description: "Big, made-to-order kotas with all the good stuff. Find your next favourite at Village Kotas & Chips.",
  icons: { icon: "/images/icon.ico" }
};

export const viewport: Viewport = {
  themeColor: "#171914",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} bg-background`}>
      <body className="font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
