import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = "Portfolio of Nello Aurelius, a Computer Science student at Binus University who builds web apps.";

export const metadata = {
  metadataBase: new URL("https://portfolio-nello-aurelius.vercel.app"),
  title: "Portfolio Nello Aurelius",
  description,
  openGraph: { type: "website", siteName: "Portfolio Nello Aurelius", title: "Portfolio Nello Aurelius", description, url: "/" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${geist.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
