import StarCursor from "@/components/star-cursor";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Comic_Neue, Inter as FontSans, Inter_Tight, Unbounded } from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

// Heavy display face for headings.
const fontDisplay = Unbounded({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-display",
});

// Tight grotesque for body prose.
const fontBody = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
});

// Comic lettering for the caption boxes in the hero.
const fontComic = Comic_Neue({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  variable: "--font-comic",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: DATA.name,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: `${DATA.name}`,
    description: DATA.description,
    url: DATA.url,
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: `${DATA.name}`,
    card: "summary_large_image",
  },
  verification: {
    google: "",
    yandex: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-black font-sans text-zanah antialiased",
          fontSans.variable,
          fontDisplay.variable,
          fontBody.variable,
          fontComic.variable
        )}
      >
        <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
        <StarCursor />
      </body>
    </html>
  );
}
