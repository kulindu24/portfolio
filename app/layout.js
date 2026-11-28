import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description: profile.heroBio,
  openGraph: {
    title: `${profile.name} — Portfolio`,
    description: profile.heroBio,
    url: siteUrl,
    siteName: `${profile.name} — Portfolio`,
    images: [{ url: profile.photo }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Portfolio`,
    description: profile.heroBio,
    images: [profile.photo],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <span className="crop crop-tl" aria-hidden="true"></span>
        <span className="crop crop-tr" aria-hidden="true"></span>
        <span className="crop crop-bl" aria-hidden="true"></span>
        <span className="crop crop-br" aria-hidden="true"></span>
        {children}
      </body>
    </html>
  );
}
