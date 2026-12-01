import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { company } from "@/lib/company";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wellgotransport.com"),
  title: {
    default: "Wellgo Transport Inc. | Freight Transportation from Montreal",
    template: "%s | Wellgo Transport Inc.",
  },
  description:
    "Wellgo Transport Inc. is a Canadian interstate for-hire property carrier based in Saint-Laurent, Montreal, Quebec. Dry van, flatbed, and general freight transportation.",
  keywords: [
    "Wellgo Transport",
    "freight transportation Montreal",
    "dry van",
    "flatbed",
    "Saint-Laurent trucking",
    "Canadian carrier",
  ],
  openGraph: {
    title: "Wellgo Transport Inc.",
    description:
      "Reliable freight transportation from Saint-Laurent, Montreal. Dry van, flatbed, and general freight.",
    type: "website",
    locale: "en_CA",
    siteName: "Wellgo Transport Inc.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.legalName,
  image: "/images/hero-poster.jpg",
  url: "https://wellgotransport.com",
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1,
    addressLocality: "Saint-Laurent",
    addressRegion: "QC",
    postalCode: "H4L 2R7",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.5067,
    longitude: -73.6825,
  },
  areaServed: "Canada",
  description:
    "Interstate for-hire property carrier offering dry van, flatbed, and general freight transportation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
