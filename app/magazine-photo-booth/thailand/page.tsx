
import type { Metadata } from "next"
import MagazineThailand from "./MagazineThailand"

const BASE_URL = "https://theluxurybooths.com"
const PAGE_URL = `${BASE_URL}/magazine-photo-booth/thailand`

export const metadata: Metadata = {
  title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
  description:
    "Explore luxury Magazine Photo Booth experiences in Thailand for destination weddings, corporate events, exhibitions and private celebrations. Create editorial-style magazine covers with professional photography and instant premium prints.",
  alternates: {
    canonical: PAGE_URL,
  },
  keywords: [
    "magazine photo booth Thailand",
    "magazine photo booth rental Thailand",
    "Vogue magazine photo booth Thailand",
    "Vogue photo booth Thailand",
    "luxury magazine photo booth Thailand",
    "photo booth for destination weddings Thailand",
    "wedding photo booth Thailand",
    "corporate photo booth Thailand",
    "magazine cover photo booth Thailand",
    "international magazine photo booth rental",
    "luxury photo booth rental Thailand",
  ],
  openGraph: {
    title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
    description:
      "Bring an editorial-style Magazine Photo Booth experience to destination weddings, corporate events and premium celebrations across Thailand.",
    url: PAGE_URL,
    siteName: "The Luxury Booths",
    type: "website",
    images: [
      {
        url: "/magazine-photo-booth.webp",
        width: 1200,
        height: 630,
        alt: "Luxury Magazine Photo Booth by The Luxury Booths",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
    description:
      "Luxury editorial-style Magazine Photo Booth experiences for destination weddings and premium events across Thailand.",
    images: ["/magazine-photo-booth.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: BASE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Magazine Photo Booth",
      item: `${BASE_URL}/magazine-photo-booth`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Thailand",
      item: PAGE_URL,
    },
  ],
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Magazine Photo Booth Rental in Thailand",
  description:
    "Luxury editorial-style Magazine Photo Booth experiences for destination weddings, corporate events, exhibitions, brand activations and private celebrations across Thailand.",
  serviceType: "Magazine Photo Booth Rental",
  url: PAGE_URL,
  areaServed: {
    "@type": "Country",
    name: "Thailand",
  },
  provider: {
    "@type": "Organization",
    name: "The Luxury Booths",
    url: BASE_URL,
    email: "enquiry@theluxurybooths.com",
    telephone: "+91-9266037002",
  },
}

export default function ThailandMagazinePhotoBoothPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
        }}
      />

      <MagazineThailand />
    </>
  )
}
