import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import Script from "next/script";
import { Analytics, consentDefaultsScript } from "@/components/Analytics";
import { analyticsEnabled } from "@/lib/analytics";
import { MotionProvider } from "@/components/MotionProvider";
import { defaultDescription, defaultTitle, keywords, openGraphBase, siteName, siteUrl, twitterBase } from "@/lib/site";
import "./globals.css";

const display = Sora({ variable: "--font-display", subsets: ["latin"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s · ${siteName}` },
  description: defaultDescription,
  keywords,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "business",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: openGraphBase,
  twitter: twitterBase,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1324",
  colorScheme: "light",
};

// Hides intro-animated elements before first paint; Hero removes the flag once GSAP has set their start state.
const introPendingScript =
  "document.documentElement.dataset.intro='pending';setTimeout(function(){delete document.documentElement.dataset.intro},4000)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-RW" className={`${display.variable} ${body.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introPendingScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        {analyticsEnabled && (
          <Script id="consent-defaults" strategy="beforeInteractive">
            {consentDefaultsScript}
          </Script>
        )}
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold px-5 py-3 font-semibold text-navy-deep shadow-lg transition-transform focus:translate-y-0"
        >
          Skip to main content
        </a>
        <MotionProvider>
          {children}
          <Analytics />
        </MotionProvider>
      </body>
    </html>
  );
}
