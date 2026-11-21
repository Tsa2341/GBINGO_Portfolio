import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import "./globals.css";

const display = Sora({ variable: "--font-display", subsets: ["latin"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? "http://localhost:3000"),
  title: {
    default: "G.BINGO Ltd — Office Supplies, Branding & IT Solutions in Rwanda",
    template: "%s · G.BINGO Ltd",
  },
  description:
    "G.BINGO Limited supplies bank stationery, branding and promotional materials, and IT equipment and support to banks, government, NGOs and businesses across Rwanda.",
  openGraph: {
    title: "G.BINGO Ltd",
    description: "Office supplies, branding and IT solutions in Rwanda.",
    images: ["/logos/gbingo.jpg"],
    locale: "en_RW",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
