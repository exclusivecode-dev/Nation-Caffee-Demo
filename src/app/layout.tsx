import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { siteSettings, contact, location, openingHours, socials } from "@/content/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
  display: "swap",
});

/**
 * Fraunces has no Cyrillic — the RU edition swaps its display serif to
 * Playfair Display (full Cyrillic + italic), the closest editorial match.
 * Wired via `html[lang="ru"]` in globals.css.
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: `${siteSettings.name} — ${siteSettings.tagline}`,
    template: `%s · ${siteSettings.name}`,
  },
  description: siteSettings.metaDescription,
  keywords: [
    "Coffee Nation",
    "specialty coffee Tashkent",
    "coffee roastery Tashkent",
    "coffee Tashkent",
    "Afrosiab coffee",
  ],
  authors: [{ name: siteSettings.name }],
  openGraph: {
    title: `${siteSettings.name} — ${siteSettings.tagline}`,
    description: siteSettings.metaDescription,
    siteName: siteSettings.name,
    locale: "en_US",
    type: "website",
    // og:image and twitter:image are provided by the file-based
    // opengraph-image.jpg / twitter-image.jpg conventions.
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteSettings.name} — ${siteSettings.tagline}`,
    description: siteSettings.metaDescription,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#211711",
  width: "device-width",
  initialScale: 1,
};

/** Local-business structured data — only verified facts. */
function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: siteSettings.name,
    description: siteSettings.metaDescription,
    telephone: contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.street,
      addressLocality: location.city,
      addressCountry: "UZ",
    },
    servesCuisine: ["Coffee", "Specialty coffee"],
    priceRange: "$$",
    sameAs: socials.map((s) => s.href),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "21:00",
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${playfair.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body
        className="font-sans antialiased bg-background text-foreground"
      >
        {children}
        <LocalBusinessJsonLd />
        <Toaster />
      </body>
    </html>
  );
}
