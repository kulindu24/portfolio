import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Kulindu Pabasara - Portfolio",
  description: "Software Engineer // Product Designer",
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
