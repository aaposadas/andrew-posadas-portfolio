import type { Metadata } from "next";
import { Libre_Caslon_Display, Manrope, Montserrat, Roboto } from "next/font/google";
import "./globals.css";
import "./print.css";
import PrintMotion from "@/components/PrintMotion";
import Navbar from "../components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500"], // Light, Regular, Medium
  variable: "--font-roboto",
  display: "swap",
});

const caslon = Libre_Caslon_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-caslon",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Andrew Posadas | IT Consultant & Software Developer",
  description:
    "I’m Andrew Posadas, an IT consultant and software developer who enjoys helping people make better use of technology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${roboto.variable} ${caslon.variable} ${manrope.variable} antialiased`}
      >
        <Navbar />
        {children}
        <PrintMotion />
        <Analytics />
        <SpeedInsights />
        <Footer />
      </body>
    </html>
  );
}