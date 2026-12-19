import JsonLd from "./components/JsonLd";
import { site, organizationId, websiteId } from "./product";
import type { Metadata } from "next";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "TourAudit | Itinerary Quality Control for Travel Consultants",
  description: "TourAudit helps travel consultants identify potential itinerary gaps, conflicts and practical concerns before an itinerary reaches the client.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "TourAudit",
    title: "TourAudit | Itinerary Quality Control for Travel Consultants",
    description: "A structured second review for travel consultants before an itinerary reaches the client.",
  },
  verification: { google: "hlJMv_5tK8BylfpYatfNcBDhtENXkoKaEntShZk2VwY" },
  icons: {
    icon: "/touraudit-icon.svg",
    shortcut: "/touraudit-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "TourAudit",
        url: site,
        logo: site + "/touraudit-logo-horizontal.svg",
        email: "hello@touraudit.com",
        description: "TourAudit provides AI-assisted itinerary quality control for travel consultants.",
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site,
        name: "TourAudit",
        publisher: { "@id": organizationId },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en">
      <body className="antialiased">
        <JsonLd data={structuredData} />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
