import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CommandPalette from "@/components/CommandPalette";
import GoogleAnalyticsPageTracker from "@/components/GoogleAnalyticsPageTracker";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const googleAnalyticsId = "G-T8XMD431WN";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tinasheosewe.com"),
  title: "Tinashe Osewe — Software Engineer",
  description: "Software engineer building AI products, data-intensive platforms, and polished mobile applications from concept to production. Based in New York.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  },
  keywords: ["software engineer", "AI engineer", "full stack developer", "Goldman Sachs", "New York", "FastAPI", "Next.js", "LangChain", "Swift", "TypeScript", "portfolio"],
  authors: [{ name: "Tinashe Osewe", url: "https://tinasheosewe.com" }],
  creator: "Tinashe Osewe",
  openGraph: {
    title: "Tinashe Osewe — Software Engineer",
    description: "Software engineer building AI products and end-to-end software with strong technical and product foundations.",
    url: "https://tinasheosewe.com",
    siteName: "Tinashe Osewe",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tinashe Osewe — Software Engineer",
    description: "Software engineer building AI products and end-to-end software with strong technical and product foundations.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} grain`}>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${googleAnalyticsId}', { send_page_view: false });
          `}
        </Script>
        <Suspense fallback={null}>
          <GoogleAnalyticsPageTracker measurementId={googleAnalyticsId} />
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Tinashe Osewe",
            url: "https://tinasheosewe.com",
            jobTitle: "Software Engineer",
            worksFor: { "@type": "Organization", name: "Goldman Sachs" },
            knowsAbout: ["Artificial Intelligence", "Full Stack Development", "LangChain", "FastAPI", "Next.js", "Swift", "TypeScript", "Python"],
            alumniOf: { "@type": "CollegeOrUniversity", name: "Rensselaer Polytechnic Institute" },
            sameAs: [
              "https://www.linkedin.com/in/tinasheosewe/",
              "https://github.com/tinasheosewe"
            ]
          }) }}
        />
        <Preloader />
        <Cursor />
        <SmoothScroll />
        <Nav />
        <CommandPalette />
        {children}
      </body>
    </html>
  );
}
