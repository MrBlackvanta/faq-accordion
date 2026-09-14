import {
  BackgroundPatternDesktopSVG,
  BackgroundPatternMobileSVG,
} from "@/components/icons";
import Footer from "@/components/layout/footer";
import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import { SITE_URL } from "@/app/site";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const title = "FAQ Accordion";
const description =
  "Answers to the questions people ask most, in an accordion that opens one panel at a time and works entirely from the keyboard.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: title,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F9F0FF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable} antialiased`}>
      <body className="bg-light-pink relative flex min-h-dvh w-full flex-col items-center justify-between">
        <BackgroundPatternMobileSVG
          className="absolute top-0 left-0 sm:hidden"
          aria-hidden="true"
        />
        <BackgroundPatternDesktopSVG
          className="absolute top-0 left-0 hidden sm:block"
          aria-hidden="true"
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
