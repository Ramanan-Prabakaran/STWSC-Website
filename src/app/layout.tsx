import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Best Honda Bike Service Centre in Pondicherry | Shankar Two Wheeler Service & Spare Centre",
  description: "Looking for the best Honda bike service centre in Pondicherry? Shankar Two Wheeler Service & Spare Centre has been serving riders since 2009 with 17+ years of Honda technical expertise. We specialize in Honda motorcycles, scooters, CBR Series, BigWing bikes, engine repairs, diagnostics, and genuine spare parts.",
  icons: {
    icon: "/favicon.svg",
  },
  keywords: [
    "Best Honda Service Centre in Pondicherry",
    "Honda Bike Service Pondicherry",
    "Honda Scooter Service Pondicherry",
    "Honda Mechanic Pondicherry",
    "Honda Workshop Pondicherry",
    "Honda Repair Pondicherry",
    "Honda Spare Parts Pondicherry",
    "Honda Bike Repair Pondicherry",
    "Honda Motorcycle Repair Pondicherry",
    "Best Bike Service Centre Pondicherry",
    "Two Wheeler Service Pondicherry",
    "Honda Activa Service Pondicherry",
    "Honda CBR Service Pondicherry",
    "Honda BigWing Service Pondicherry"
  ],
  openGraph: {
    title: "Best Honda Bike Service Centre in Pondicherry | Shankar Two Wheeler",
    description: "Serving Pondicherry since 2009 with 17+ years of Honda technical expertise. Honest service, genuine parts, and expert mechanics.",
    url: "https://shankartwowheeler.in",
    siteName: "Shankar Two Wheeler Service & Spare Centre",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honda Bike Service Centre in Pondicherry",
    description: "Trusted Honda specialists serving Pondicherry since 2009. 17+ years of expertise.",
  },
  alternates: {
    canonical: "https://shankartwowheeler.in",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoRepair"],
    "name": "Shankar Two Wheeler Service & Spare Centre",
    "image": "https://shankartwowheeler.in/images/hness-350.jpg",
    "description": "Professional Honda two-wheeler service workshop in Pondicherry with 17+ years of expertise.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "No:9/A, Karunakara Pillai St, Kuyavarpalayam",
      "addressLocality": "Puducherry",
      "addressRegion": "Puducherry",
      "postalCode": "605013",
      "addressCountry": "IN"
    },
    "telephone": "+919345425790",
    "openingHours": "Mo,Tu,We,Th,Fr,Sa 07:30-20:30",
    "founder": {
      "@type": "Person",
      "name": "Shankar"
    },
    "foundingDate": "2009"
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col antialiased bg-background text-foreground`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
