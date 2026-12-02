import type { MetadataRoute } from "next"

const baseUrl = "https://theluxurybooths.com"

const landingCities = [
  "delhi",
  "ghaziabad",
  "noida",
  "gurugram",
  "faridabad",
  "ahmedabad",
  "jaipur",
  "udaipur",
  "mumbai",
  "pune",
  "bangalore",
  "thailand",
  "bangkok",
  "pattaya",
  "phuket",
  "chiang-mai",
  "koh-samui",
]

const cities = [
  "delhi",
  "ghaziabad",
  "noida",
  "gurugram",
  "faridabad",
  "ahmedabad",
  "jaipur",
  "udaipur",
  "mumbai",
  "pune",
  "bangalore",
]

const blogSlugs = [
  "about-the-luxury-booths",
  "magazine-photo-booth-wedding-trend-india-2026",
  "best-photo-booth-ideas-luxury-weddings",
  "instagram-worthy-wedding-ideas",
  "branded-event-activations-delhi-ncr",
  "what-is-a-magazine-photo-booth",
  "magazine-photo-booth-for-corporate-events",
]

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep the sitemap's modification time current; Next.js generates this route dynamically.
  // const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      // lastModified: now,
      changeFrequency: "weekly", priority: 1
    },
    {
      url: `${baseUrl}/llms.txt`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.8
    },
    {
      url: `${baseUrl}/llms-full.txt`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.8
    },
    {
      url: `${baseUrl}/gallery`,
      // lastModified: now,
      changeFrequency: "weekly", priority: 0.8
    },
    {
      url: `${baseUrl}/blog`,
      // lastModified: now,
      changeFrequency: "weekly", priority: 0.7
    },
    {
      url: `${baseUrl}/about`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.6
    },
    {
      url: `${baseUrl}/products`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.95
    },
    {
      url: `${baseUrl}/photo-booth-rental-in-delhi-ncr`,
      // lastModified: now,
      changeFrequency: "weekly", priority: 0.9
    },
    {
      url: `${baseUrl}/magazine-photo-booth`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/magazine-photo-booth/images`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/magazine-photo-booth/for-sale`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/magazine-photo-booth/for-corporate-events`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/mirror-selfie-booth`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/vintage-photo-booth`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/mirror-photo-booth`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/strip-photo-booth`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/butterfly-drone`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/photo-booth-for-weddings`,
      // lastModified: now,
      changeFrequency: "monthly", priority: 0.9
    },
    {
      url: `${baseUrl}/photo-booth-for-corporate-events`,
      // lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ]

  const cityLandingRoutes: MetadataRoute.Sitemap = landingCities.map((city) => ({
    url: `${baseUrl}/photo-booth-rental-in-${city}`,
    // lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }))

  const magazineCityRoutes: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/magazine-photo-booth/${city}`,
    // lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }))

  const vintageCityRoutes: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/vintage-photo-booth/${city}`,
    // lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  const butterflyCityRoutes: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/butterfly-drone/${city}`,
    // lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    // lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [
    ...staticRoutes,
    ...cityLandingRoutes,
    ...magazineCityRoutes,
    ...vintageCityRoutes,
    ...butterflyCityRoutes,
    ...blogRoutes,
  ]
}
