import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://guide.worshippersoftruth.com"),
  title: {
    default: "WOT TEAM Guide",
    template: "%s · WOT TEAM",
  },
  description: "How the WOT TEAM runs Worshippers of Truth — no code.",
  icons: { icon: "/favicon.svg" },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-serif text-foreground">
        {children}
      </body>
    </html>
  );
}
