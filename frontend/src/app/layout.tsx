/**
 * Root Layout
 *
 * Provides the shared HTML shell, global styles,
 * and metadata for the full application.
 */

import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// Shared metadata for the browser and search engines.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.alviontravels.in"),
  title: "Alvion Travels | Explore Beyond, beautifully planned",
  description:
    "Alvion Travels creates considered, memorable journeys for curious travellers around the world.",
  authors: [
    {
      name: "Ayman Khan",
      url: "https://www.linkedin.com/in/ayman-khan-82045935b",
    },
  ],
  creator: "Ayman Khan",
  publisher: "Alvion Travels",
  openGraph: {
    title: "Alvion Travels | Explore Beyond, beautifully planned",
    description:
      "Alvion Travels creates considered, memorable journeys for curious travellers around the world.",
    url: "https://www.alviontravels.in",
    siteName: "Alvion Travels",
    images: [
      {
        url: "/images/hero-maldives.png",
        width: 1200,
        height: 630,
        alt: "Alvion Travels | Explore Beyond",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alvion Travels | Explore Beyond, beautifully planned",
    description:
      "Alvion Travels creates considered, memorable journeys for curious travellers around the world.",
    creator: "@AK475823",
    images: ["/images/hero-maldives.png"],
  },
};

// Root HTML wrapper for all rendered content.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Alvion Travels",
    url: "https://www.alviontravels.in",
    author: {
      "@type": "Person",
      name: "Ayman Khan",
      url: "https://www.linkedin.com/in/ayman-khan-82045935b",
      sameAs: [
        "https://www.linkedin.com/in/ayman-khan-82045935b",
        "https://x.com/AK475823",
      ],
    },
  };

  return (
    <html lang="en" className="h-full antialiased">
      {/* Application content */}
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}