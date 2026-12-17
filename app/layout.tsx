import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Desye Alemu Teferi | Food Technology Researcher & Lecturer",
  description: "Academic and research portfolio of Desye Alemu Teferi — Food Technology, Food Science, post-harvest technology and food research.",
  metadataBase: new URL("https://desyealemu.vercel.app"),
  openGraph: {
    title: "Desye Alemu Teferi — Food Technology & Research",
    description: "Research, teaching and publications in food science and technology.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
