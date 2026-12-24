import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/ibm-plex-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akhil Senthil | AI/ML Researcher & Full-Stack Developer",
  description:
    "Akhil Senthil builds computer vision pipelines, machine learning applications and embedded prototypes. Explore engineering case studies, interactive results and research at Amrita Vishwa Vidyapeetham.",
  openGraph: { images: ["https://akhil-696-portfolio.vercel.app/summit.webp"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
