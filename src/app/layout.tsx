import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import "@/app/globals.css";
import { siteMetadata, siteViewport } from "@/config/metadata";
import { Footer } from "@/shared/components/layout/Footer";
import { NavBar } from "@/shared/components/navigation/NavBar";
import { AppToaster } from "@/shared/components/ui/AppToaster";
import { NavProvider } from "@/shared/providers/NavProvider";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata = siteMetadata;
export const viewport = siteViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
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
