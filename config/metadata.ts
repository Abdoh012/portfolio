import type { Metadata, Viewport } from "next";

export const siteMetadata: Metadata = {
  title: "portfolio",
  description: "Frontend developer portfolio of Abdelrahman",
  keywords: ["React", "Frontend", "Portfolio", "Developer"],
  authors: [{ name: "Abdelrahman" }],
  openGraph: {
    title: "Abdelrahman Portfolio",
    description: "Check out my projects and skills",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "https://img.icons8.com/external-icongeek26-linear-colour-icongeek26/64/external-portfolio-office-icongeek26-linear-colour-icongeek26.png",
        type: "image/png",
      },
    ],
  },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};
