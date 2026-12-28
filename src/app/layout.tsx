import { SITE_NAME, SITE_URL } from "@/app/site";
import {
  BackgroundPatternDesktop,
  BackgroundPatternMobile,
} from "@/components/icons";
import Footer from "@/components/layout/footer";
import type { Metadata, Viewport } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const title = `${SITE_NAME} | Frequently asked questions`;
const description =
  "What Journeywork is, what it costs, whether its projects can go in a portfolio, and where to get help when a challenge has you stuck.";

const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `The ${SITE_NAME} name beside its list of frequently asked questions, with the first answer open.`,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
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
      <body className="relative flex min-h-dvh w-full flex-col items-center justify-between bg-light-pink">
        <BackgroundPatternMobile
          className="absolute top-0 left-0 sm:hidden"
          aria-hidden="true"
        />
        <BackgroundPatternDesktop
          className="absolute top-0 left-0 hidden sm:block"
          aria-hidden="true"
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
