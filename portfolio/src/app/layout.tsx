import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/ibm-plex-sans";
import "./globals.css";
import "../styles/lab.css";

export const metadata: Metadata = {
  title: "Akhil Senthil | AI/ML Researcher & Full-Stack Developer",
  description:
    "Akhil Senthil is a CSE student at Amrita Vishwa Vidyapeetham, Coimbatore. Explore his computer vision research, machine learning tools and full-stack projects.",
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
