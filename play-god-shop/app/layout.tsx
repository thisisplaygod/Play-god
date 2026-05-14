import type { Metadata } from "next";
import { Pinyon_Script, Cormorant_Infant, GFS_Didot } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import "./globals.css";

const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
});

const cormorantInfant = Cormorant_Infant({
  weight: ["300", "400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-body",
});

const gfsDidot = GFS_Didot({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["greek", "latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Play God",
  description: "Play God — art and objects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${pinyonScript.variable} ${cormorantInfant.variable} ${gfsDidot.variable} antialiased bg-antique text-ink custom-cursor`}
      >
        <Cursor />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
