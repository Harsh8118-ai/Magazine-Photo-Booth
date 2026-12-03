
import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import Script from "next/script"
import {
  ArrowLeft,
  Camera,
  Zap,
  Users,
  Star,
  Sparkles,
  Globe,
} from "lucide-react"

import MiddleOneSection from "@/components/products/magazine-photo-booth/middle-1.client"
import MiddleTwoSection from "@/components/products/magazine-photo-booth/middle-2.client"
import FooterClientTwo from "@/components/hero/footer.client-2"
import FloatingPricingButton from "@/components/floating-pricing-button"

const baseUrl = "https://theluxurybooths.com"
const pageUrl = `${baseUrl}/magazine-photo-booth/thailand`

export const metadata: Metadata = {
  title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
  description:
    "Explore a luxury Magazine Photo Booth experience for weddings, destination celebrations and corporate events in Thailand. Enquire with The Luxury Booths for international event bookings.",
  alternates: {
    canonical: pageUrl,
  },
  keywords: [
    "magazine photo booth rental Thailand",
    "magazine photo booth Thailand",
    "Vogue photo booth Thailand",
    "Vogue magazine photo booth rental Thailand",
    "luxury photo booth Thailand",
    "magazine cover photo booth Thailand",
    "wedding photo booth Thailand",
    "destination wedding photo booth Thailand",
    "corporate event photo booth Thailand",
  ],
  openGraph: {
    title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
    description:
      "A premium magazine-cover photo experience for destination weddings, celebrations and corporate events in Thailand.",
    url: pageUrl,
    siteName: "The Luxury Booths",
    type: "website",
    images: [
      {
        url: "/magazine-photo-booth.webp",
        width: 1200,
        height: 630,
        alt: "The Luxury Booths Magazine Photo Booth experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Magazine Photo Booth Rental in Thailand | The Luxury Booths",
    description:
      "Discover a luxury magazine-cover photo booth experience for events in Thailand.",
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

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Magazine Photo Booth Rental in Thailand",
  description:
    "A luxury magazine-cover photo booth experience for destination weddings, private celebrations and corporate events in Thailand. International bookings are subject to availability and logistical confirmation.",
  serviceType: "Magazine Photo Booth Rental",
  url: pageUrl,
  areaServed: {
    "@type": "Country",
    name: "Thailand",
  },
  provider: {
    "@type": "Organization",
    name: "The Luxury Booths",
    url: baseUrl,
    telephone: "+91-9266037002",
    email: "enquiry@theluxurybooths.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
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
      item: baseUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: `${baseUrl}/products`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Magazine Photo Booth",
      item: `${baseUrl}/magazine-photo-booth`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Thailand",
      item: pageUrl,
    },
  ],
}

const features = [
  {
    icon: Star,
    title: "Editorial Magazine Aesthetic",
    description:
      "A striking magazine-inspired frame designed to give guests a cover-star moment.",
  },
  {
    icon: Zap,
    title: "Personalised Cover Prints",
    description:
      "Custom magazine-style layouts featuring event names, couple names, themes or brand identity.",
  },
  {
    icon: Camera,
    title: "Professional Photography",
    description:
      "A photography-led experience designed around flattering portraits and memorable keepsakes.",
  },
  {
    icon: Users,
    title: "Guest Engagement",
    description:
      "An interactive experience that gives guests something memorable to participate in and take home.",
  },
]

const eventTypes = [
  {
    title: "Destination Weddings",
    description:
      "Create a distinctive guest experience for wedding celebrations, receptions and multi-day festivities.",
  },
  {
    title: "Luxury Resort Celebrations",
    description:
      "Add an editorial-style photo experience to private celebrations and carefully planned resort events.",
  },
  {
    title: "Corporate Events & Brand Activations",
    description:
      "Bring a personalised magazine-cover concept to product launches, corporate gatherings and brand experiences.",
  },
  {
    title: "Private Parties & Milestone Events",
    description:
      "Give guests a personalised keepsake at birthdays, anniversaries and special celebrations.",
  },
]

const destinations = [
  {
    name: "Bangkok",
    href: "/photo-booth-rental-in-bangkok",
  },
  {
    name: "Phuket",
    href: "/photo-booth-rental-in-phuket",
  },
  {
    name: "Pattaya",
    href: "/photo-booth-rental-in-pattaya",
  },
  {
    name: "Chiang Mai",
    href: "/photo-booth-rental-in-chiang-mai",
  },
  {
    name: "Koh Samui",
    href: "/photo-booth-rental-in-koh-samui",
  },
]

const faqs = [
  {
    question: "What is a Magazine Photo Booth?",
    answer:
      "A Magazine Photo Booth is an interactive photography experience built around a magazine-cover concept. Guests pose for photographs and receive personalised magazine-style prints designed around the event.",
  },
  {
    question: "Can the magazine covers be customised for our Thailand event?",
    answer:
      "Yes. Magazine-style layouts can be personalised with event names, couple names, logos, brand identity and suitable design elements. The design scope and approval process are discussed during booking.",
  },
  {
    question: "Can The Luxury Booths travel to Thailand for an event?",
    answer:
      "The Luxury Booths is based in India and welcomes international event enquiries. Thailand bookings are subject to date availability, travel arrangements, venue requirements, logistics and final confirmation.",
  },
  {
    question: "Which locations in Thailand can I enquire about?",
    answer:
      "You can enquire about events in Bangkok, Phuket, Pattaya, Chiang Mai, Koh Samui and other locations in Thailand. Each enquiry is evaluated according to the event date, venue and logistical requirements.",
  },
  {
    question: "How can I enquire about a Magazine Photo Booth for my event?",
    answer:
      "Share your event date, venue or destination, event type and expected guest count with our team. We can then review the requirements and discuss availability, scope and logistics.",
  },
  {
    question: "Are travel and setup arrangements included automatically?",
    answer:
      "No. International travel, transportation, venue access, setup arrangements and other event-specific requirements are reviewed individually and confirmed in the final proposal.",
  },
]

export default function ThailandMagazinePhotoBoothPage() {
  return (
    <>
      <Script
        id="thailand-magazine-service-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />

      <Script
        id="thailand-magazine-breadcrumb-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main className="min-h-screen bg-black text-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3">
            <Link
              href="/magazine-photo-booth"
              className="flex items-center gap-2 text-gold hover:text-yellow-300 transition-colors"
              aria-label="Back to Magazine Photo Booth"
            >
              <ArrowLeft size={20} />
              <span className="hidden sm:block">Back</span>
            </Link>

            <p className="text-lg sm:text-2xl font-display text-center font-bold text-gradient">
              Magazine Photo Booth
            </p>

            <Link
              href="/photo-booth-rental-in-thailand"
              className="text-xs sm:text-sm text-gray-300 hover:text-gold transition-colors"
            >
              Thailand
            </Link>
          </div>
        </header>

        {/* Visible Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
        >
          <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/products" className="hover:text-gold">
                Products
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link
                href="/magazine-photo-booth"
                className="hover:text-gold"
              >
                Magazine Photo Booth
              </Link>
            </li>
            <li>/</li>
            <li className="text-gold" aria-current="page">
              Thailand
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-b from-gold/20 to-transparent opacity-50" />

          <div className="max-w-6xl mx-auto relative z-10">
            <p className="text-gold text-center uppercase tracking-[0.25em] text-xs sm:text-sm mb-5">
              The Luxury Booths · International Experiences
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-6 text-center text-balance text-gradient">
              Magazine Photo Booth Rental in Thailand
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 text-center max-w-4xl mx-auto mb-4">
              Bring an editorial-inspired photo experience to your
              destination wedding, luxury celebration or corporate event
              in Thailand.
            </p>

            <p className="text-base sm:text-lg text-gray-400 text-center max-w-3xl mx-auto mb-9">
              The Luxury Booths creates personalised magazine-cover
              experiences where guests step into the spotlight and leave
              with a memorable keepsake.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="/photo-booth-rental-in-thailand"
                className="px-7 py-3 rounded-full bg-gold text-black font-semibold hover:bg-yellow-300 transition-colors"
              >
                Enquire for Thailand
              </Link>

              <Link
                href="/magazine-photo-booth"
                className="px-7 py-3 rounded-full border border-gold/50 text-white hover:bg-gold/10 transition-colors"
              >
                Explore the Magazine Booth
              </Link>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-start sm:gap-12 lg:gap-20">
            <div className="w-full sm:w-auto flex justify-center mb-8 sm:mb-0">
              <div className="relative rounded-xl overflow-hidden glass-enhanced border border-gold/30">
                <Image
                  src="/magazine-photo-booth.webp"
                  alt="The Luxury Booths magazine-style photo booth experience"
                  width={400}
                  height={500}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                />
              </div>
            </div>

            <div className="flex-1">
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6 text-gradient text-center sm:text-left">
                A Magazine-Cover Experience for Events in Thailand
              </h2>

              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                A great event is remembered not only for how it looks,
                but for how it makes people feel. The Magazine Photo Booth
                brings an editorial-inspired experience to the celebration,
                allowing guests to become the stars of their own
                personalised magazine covers.
              </p>

              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                From destination weddings and resort celebrations to
                corporate launches and private events, the experience
                combines photography, visual presentation and personalised
                keepsakes in one engaging setup.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                For events in Thailand, every enquiry is reviewed around
                the event location, date, venue requirements and
                international logistics before a booking is confirmed.
              </p>
            </div>
          </div>
        </section>

        {/* Event Types */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-5">
                Designed for Memorable Events
              </h2>
              <p className="text-gray-400 text-lg">
                An interactive photo experience that can complement
                different event formats and celebration styles.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {eventTypes.map((item) => (
                <div
                  key={item.title}
                  className="glass-enhanced p-6 sm:p-8 rounded-xl border border-gold/20 hover:border-gold/50 transition-all"
                >
                  <h3 className="text-xl font-semibold mb-3 text-gold">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-gold/10 via-transparent to-gold/10">
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="w-9 h-9 text-gold mx-auto mb-6" />

            <p className="text-3xl sm:text-4xl font-display font-bold text-gold mb-6">
              Step Inside. Become the Cover Star.
            </p>

            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-4">
              More than a photograph, it is a personalised moment
              presented with the style of a magazine cover.
            </p>

            <p className="text-gold/80 italic">
              An editorial touch to an unforgettable celebration.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-12 text-center text-gradient">
              The Magazine Photo Booth Experience
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => {
                const Icon = feature.icon

                return (
                  <div
                    key={feature.title}
                    className="glass-enhanced p-6 rounded-xl border border-gold/20 hover:border-gold/50 transition-all"
                  >
                    <Icon className="size-9 text-gold mb-5" />
                    <h3 className="text-lg font-bold mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Customisation */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-6">
              Personalised Magazine Covers for Your Event
            </h2>

            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Make the experience feel connected to your celebration.
              Magazine-cover designs can be tailored with the couple's
              names, event title, brand identity, colours and creative
              direction.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
              {[
                {
                  title: "Wedding Personalisation",
                  description:
                    "Couple names, wedding dates, monograms and celebration themes.",
                },
                {
                  title: "Corporate Branding",
                  description:
                    "Brand names, campaign identity, logos and event messaging.",
                },
                {
                  title: "Creative Themes",
                  description:
                    "Custom titles, visual treatments and magazine-inspired layouts.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="glass-enhanced rounded-xl p-6 border border-gold/20"
                >
                  <h3 className="text-gold font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Thailand destinations */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <Globe className="w-9 h-9 text-gold mx-auto mb-4" />

              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4">
                Explore Photo Booth Experiences Across Thailand
              </h2>

              <p className="text-gray-400 max-w-3xl mx-auto">
                Planning an event in one of Thailand's popular
                destinations? Explore the location pages and share
                your event requirements with our team.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {destinations.map((destination) => (
                <Link
                  key={destination.name}
                  href={destination.href}
                  className="px-5 py-3 rounded-full border border-gold/30 text-gray-200 hover:text-white hover:border-gold/70 hover:bg-gold/10 transition-all"
                >
                  {destination.name}
                </Link>
              ))}
            </div>

            <p className="text-center text-xs text-gray-500 mt-7">
              International event bookings are subject to availability,
              travel arrangements and final logistical confirmation.
            </p>
          </div>
        </section>

        {/* Booking process */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-center text-gradient mb-12">
              Planning Your Thailand Event
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
              {[
                {
                  number: "01",
                  title: "Share Your Event Details",
                  description:
                    "Tell us your event date, destination, venue and expected guest count.",
                },
                {
                  number: "02",
                  title: "Review the Requirements",
                  description:
                    "We assess the booth requirements, travel arrangements, venue logistics and availability.",
                },
                {
                  number: "03",
                  title: "Confirm Your Experience",
                  description:
                    "Once the scope, schedule and proposal are agreed, the booking can be confirmed.",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="glass-enhanced p-7 rounded-xl border border-gold/20"
                >
                  <p className="text-3xl font-display text-gold mb-5">
                    {step.number}
                  </p>
                  <h3 className="text-lg font-semibold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-center text-gradient mb-10">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  className="group glass-enhanced rounded-xl border border-gold/20 p-5 sm:p-6"
                  open={index === 0}
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base sm:text-lg font-semibold text-white">
                    {faq.question}
                    <span className="text-gold text-xl group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>

                  <p className="text-gray-400 leading-relaxed mt-4">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-gold/15 via-transparent to-gold/15">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-gradient mb-6">
              Bring the Magazine Experience to Your Thailand Event
            </h2>

            <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-9">
              Share your event details with The Luxury Booths.
              Our team will review the destination, date and
              requirements for your enquiry.
            </p>

            <Link
              href="/photo-booth-rental-in-thailand"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-gold text-black font-bold hover:bg-yellow-300 transition-colors"
            >
              Enquire About Your Event
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="py-10 sm:py-12 px-4 sm:px-6 bg-gray-900 border-t border-gray-800"
          role="contentinfo"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-display text-2xl font-bold mb-4 text-gradient">
                  The Luxury Booths
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A luxury photo booth experience brand for premium
                  weddings, corporate events and private celebrations.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Explore</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li>
                    <Link
                      href="/magazine-photo-booth"
                      className="hover:text-gold"
                    >
                      Magazine Photo Booth
                    </Link>
                  </li>
                  <li>
                    <Link href="/products" className="hover:text-gold">
                      All Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/photo-booth-rental-in-thailand"
                      className="hover:text-gold"
                    >
                      Photo Booth Rental in Thailand
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-gold">
                      About Us
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <div className="space-y-3 text-gray-400 text-sm">
                  <p>
                    <a href="tel:+919266037002" className="hover:text-gold">
                      +91-9266037002
                    </a>
                  </p>
                  <p>
                    <a
                      href="mailto:enquiry@theluxurybooths.com"
                      className="hover:text-gold"
                    >
                      enquiry@theluxurybooths.com
                    </a>
                  </p>
                  <p>Based in Noida, India · International enquiries welcome</p>
                </div>
              </div>
            </div>

            <FloatingPricingButton />
            <FooterClientTwo />
          </div>
        </footer>

        <div className="py-8 sm:hidden" />
      </main>
    </>
  )
}
