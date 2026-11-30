import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MJ Destination Event Planners",
    template: "%s | MJ Destination Event Planners",
  },
  description:
    "Thoughtfully planned weddings, private celebrations and corporate events in Kenya. Discover the art of crafting soulful experiences with MJ Destination Event Planners.",
  metadataBase: new URL("https://maryjoangathoni.wixsite.com"),
  openGraph: {
    title: "MJ Destination Event Planners",
    description: "Crafting soulful experiences, beautifully brought to life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top" className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
