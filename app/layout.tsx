import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BETU — Your Voice. Your Companion.",
    template: "%s · BETU",
  },
  description:
    "BETU is a customizable AI voice companion that listens, understands, remembers and talks with you naturally.",
  keywords: [
    "AI companion",
    "voice assistant",
    "BETU",
    "custom voice AI",
    "wake word",
    "custom commands",
    "AI memory",
    "Hinglish AI",
  ],
  authors: [{ name: "BETU" }],
  creator: "BETU",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "BETU",
    title: "BETU — Your Voice. Your Companion.",
    description:
      "Meet BETU — the AI that listens, understands and talks with you naturally. Name it. Shape it. Talk to it.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BETU — Your Voice. Your Companion.",
    description:
      "Meet BETU — the AI that listens, understands and talks with you naturally.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#04060B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-abyss font-sans text-white antialiased selection:bg-violet-deep/40 selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}