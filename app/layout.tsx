import type { ReactNode } from "react";
import { Barlow_Condensed, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteMetadata, siteViewport } from "@/config/metadata";
import { Footer } from "@/shared/components/layout/Footer";
import { NavBar } from "@/shared/components/navigation/NavBar";
import { AppToaster } from "@/shared/components/ui/AppToaster";
import { NavProvider } from "@/shared/providers/NavProvider";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${barlowCondensed.variable}`}
    >
      <body>
        <NavProvider>
          <NavBar />
          <main>{children}</main>
          <Footer />
        </NavProvider>
        <AppToaster />
      </body>
    </html>
  );
}
