import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Star, Zap, Users, Award } from "lucide-react"
import { Facebook, Instagram, X, Linkedin } from "lucide-react"
import Script from "next/script"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionWrapper } from "@/components/section-wrapper"
import FooterClientTwo from "@/components/hero/footer.client-2"
import HeroClient from "@/components/hero/hero.client"
import WhatsAppCTA from "@/components/whatsapp-cta.client"
import { AvailabilityChecker } from "@/components/availability-checker"
import { TestimonialCarousel } from "@/components/testimonial-carousel"
import { FloatingNavigation } from "@/components/floating-navigation"
import CityProductsSection from "@/components/city-products-section"
import { MobileNavigation } from "@/components/floating-navigation-mobile"


const cityData = {
    name: "Pattaya",
    state: "Thailand",
    areas: ["Central Pattaya", "North Pattaya", "South Pattaya", "Jomtien", "Na Kluea", "Bang Lamung", "Sattahip", "Chonburi"],
}
const seoCityUrl = "/photo-booth-rental-in-pattaya"
const areasText = cityData.areas.join(", ")

export function generateMetadata(): Metadata {
    const title = "Luxury Photo Booth Rental in Pattaya | The Luxury Booths"
    const description =
        "Luxury photo booth rental in Pattaya for weddings, resort celebrations and private events. Explore premium magazine, mirror and vintage booth experiences."
    const canonicalUrl = "https://theluxurybooths.com/photo-booth-rental-in-pattaya"

    return {
        title,
        description,
        alternates: { canonical: canonicalUrl },
        openGraph: {
            title,
            description,
            url: canonicalUrl,
            siteName: "The Luxury Booths",
            type: "website",
            images: [{
                url: "/the-luxury-booths.webp",
                width: 1200,
                height: 630,
                alt: "Luxury Photo Booth Rental in Pattaya",
            }],
            locale: "en_IN",
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/the-luxury-booths.webp"],
        },
        robots: { index: true, follow: true },
    }
}

export default function PattayaHomePage() {
    const schemaCity = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `Photo Booth Rental in ${cityData.name}`,
        description: `Premium photo booth rental experiences in Pattaya, subject to international travel and event availability.`,
        serviceType: "Photo Booth Rental",
        url: "https://theluxurybooths.com/photo-booth-rental-in-pattaya",
        areaServed: {
            "@type": "City",
            name: "Pattaya",
            containedInPlace: { "@type": "Country", name: "Thailand" },
        },
        provider: {
            "@type": "LocalBusiness",
            name: "The Luxury Booths",
            url: "https://theluxurybooths.com",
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

    const navigationSections = [
        { id: "hero-section", label: "Home", icon: "home" },
        { id: "product", label: "Product", icon: "package", isExternal: true, href: `/products` },
        { id: "gallery-section", label: "Gallery", icon: "camera" },
        { id: "blog", label: "Blog", icon: "blog", isExternal: true, href: "/blog" },
        { id: "testimonials-section", label: "Reviews", icon: "users" },
        { id: "faq-section", label: "FAQs", icon: "message" },
    ] as const

    const galleryImages = [
        { id: 1, src: "/Images/1.webp", alt: "Vogue-Magazine Photo Booth" },
        { id: 3, src: "/Images/3.webp", alt: "Magazine photo booth setup with premium lighting" },
        { id: 6, src: "/Images/6.webp", alt: "Magazine-style photo booth experience and cover print" },
        { id: 7, src: "/Images/7.webp", alt: "Magazine photo booth display for a premium event" },
        { id: 2, src: "/Images/2.webp", alt: "Mirror photo booth at an event with vintage booth experience" },
        { id: 4, src: "/Images/4.webp", alt: "Mirror selfie photo booth with wooden vintage design" },
        { id: 5, src: "/Images/5.webp", alt: "Vintage booth red carpet setup with instant print photo booth" },
        { id: 8, src: "/Images/8.webp", alt: "Guest enjoying vintage retro photo booth with instant prints" },
    ];

    const cities: { slug: string; name: string; current?: boolean; }[] = [
        { slug: "thailand", name: "Thailand" },
        { slug: "bangkok", name: "Bangkok" },
        { slug: "pattaya", name: "Pattaya", current: true },
        { slug: "phuket", name: "Phuket" },
        { slug: "chiang-mai", name: "Chiang Mai" },
        { slug: "koh-samui", name: "Koh Samui" },
    ]

    const faqs = [
        {
            question: "What makes The Luxury Booths different from other photo booth companies?",
            answer:
                "We specialize in premium, high-end booth experiences with luxury lighting, custom branding, instant professional-grade prints, and a fully trained team. Every setup is designed to look elegant, modern, and event-ready and never cluttered or basic.",
        },
        {
            question: "Do you travel to different cities?",
            answer:
                "Our base operations are in India, and international event enquiries are welcome. Pattaya bookings are subject to date availability, venue requirements, travel, logistics, and final confirmation.",
        },
        {
            question: "How long does setup take?",
            answer:
                "Our team requires 60–90 minutes for setup, depending on the booth type. This includes assembling the booth, configuring lighting, setting backdrops, and system testing.",
        },
        {
            question: "How much space do you need?",
            answer:
                "We require 8x10 feet for Magazine & Mirror Booth setups, and 6x8 feet for Vintage Booth and Instant Prints. Space requirements can be adjusted based on your venue layout.",
        },
        {
            question: "What are the power requirements?",
            answer:
                "A single 15-amp electrical outlet within 30–50 feet of the booth location is sufficient. All our equipment is safe and energy-efficient.",
        },
        {
            question: "Do you need internet/WiFi?",
            answer:
                "Internet is needed only if you request live-sharing features like WhatsApp sharing or instant cloud uploads. For printing and photo capture, internet is not required.",
        },
        {
            question: "How does the Magazine Photo Booth work?",
            answer:
                "Guests step inside a real magazine-style frame with LED lighting and a cinematic setup. Our photographer captures professional photos, which are then printed instantly with custom magazine-style covers.",
        },
        {
            question: "Can we customize the magazine cover?",
            answer:
                "Yes! We offer fully personalized magazine covers featuring your event name, couple names, brand logo, or theme colors. You will receive 2–3 design options to choose from.",
        },
        {
            question: "How much time do you need to design custom covers?",
            answer:
                "Custom magazine covers require 5–7 days for design and approval. For full event branding, allow 10–12 days. Express delivery can be arranged depending on the schedule.",
        },
        {
            question: "What is included in the Mirror Booth experience?",
            answer:
                "Our Mirror Booth includes interactive animations, touch-to-start features, digital signatures on photos, fun props, premium lighting, and instant prints. It’s perfect for weddings, birthdays, and luxury events.",
        },
        {
            question: "Do guests get instant prints from the Mirror Booth?",
            answer:
                "Yes, instant 4x6 or 6x8 prints are available within seconds. Unlimited prints can be included depending on your package.",
        },
        {
            question: "How is the Vintage Photo Booth different?",
            answer:
                "The Vintage Booth offers a retro aesthetic with warm tones, classic filters, and old-school charm. Prints resemble timeless film-style photos and great for weddings, themed parties, and premium décor events.",
        },
        {
            question: "Do you offer retro-style printed strips?",
            answer:
                "Yes, we offer vintage photo strips and classic retro prints for an authentic old-school experience.",
        },
        {
            question: "How fast are the instant prints?",
            answer:
                "Our high-speed dye-sublimation printers deliver professional-quality prints in 10–12 seconds per photo. The print quality is smudge-proof and lasts for decades.",
        },
        {
            question: "Can we add custom branding to the instant prints?",
            answer:
                "Absolutely. We can include your logo, wedding monogram, couple initials, event theme, or sponsor branding on each print.",
        },
        {
            question: "What print sizes do you offer?",
            answer:
                "We offer 4x6, 5x7, 6x8, vintage strips, and magazine-style prints. You may choose one or include multiple options depending on your package.",
        },
        {
            question: "Is there a limit on prints?",
            answer:
                "Most of our packages come with unlimited prints. We also offer custom print limits depending on event size and budget.",
        },
        {
            question: "When will I receive digital photos?",
            answer:
                "Digital photos are delivered within 24–48 hours via Google Drive link. Same-day delivery can be arranged on request.",
        },
        {
            question: "How many staff members will be on-site?",
            answer:
                "We always provide 2 trained professionals, a camera expert and a booth manager to ensure smooth flow, proper lighting, and guest support.",
        },
        {
            question: "Do you bring backup equipment?",
            answer:
                "Yes, we carry backup cameras, lights, printers, and essential gear to ensure uninterrupted service at every event.",
        },
        {
            question: "How early should we book?",
            answer:
                "For weddings and peak-season events, we recommend booking 3–4 weeks in advance. For last-minute bookings, slots depend on availability.",
        },
        {
            question: "What is your cancellation policy?",
            answer:
                "Cancellations 30+ days before the event get a full refund (minus admin charges). Cancellations within 14–29 days receive 50% refund. Under 14 days, the booking becomes non-refundable.",
        },
        {
            question: "Do you provide photo booth rental in Pattaya?",
            answer: "We welcome enquiries for Magazine, Mirror and Vintage photo booth experiences in Pattaya. Because The Luxury Booths is based in India, each international booking is confirmed individually after reviewing the date, venue, travel, staffing, equipment and logistics requirements.",
        },
        {
            question: "Do you have a local team in Pattaya?",
            answer: "Our base operations are in India. For Pattaya events, staffing and travel arrangements are discussed and confirmed individually as part of the event enquiry; we do not claim a permanent local team.",
        },
        {
            question: "Which Pattaya areas can you consider for an event?",
            answer: `Enquiries may include venues in ${areasText}. These are potential service locations only; travel and operational feasibility are confirmed for each event.`,
        },
        {
            question: "How does international booking work?",
            answer: "Share your event date, venue, event type, preferred booth and expected guest count. We will review availability and the travel, venue, equipment and staffing requirements before confirming a proposal.",
        },
        {
            question: "How much does a photo booth rental in Pattaya cost?",
            answer: "Pricing depends on the booth experience, event duration, customization, travel, equipment transport and operational requirements. We provide a quote after reviewing your event details.",
        },
    ];

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://theluxurybooths.com/",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Photo Booth Rental",
                item: "https://theluxurybooths.com/products",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: "Thailand",
                item: "https://theluxurybooths.com/photo-booth-rental-in-thailand",
            },
            {
                "@type": "ListItem",
                position: 4,
                name: "Pattaya",
                item: "https://theluxurybooths.com/photo-booth-rental-in-pattaya",
            },
        ],
    }

    return (
        <main className="min-h-screen bg-black text-white overflow-x-hidden overflow-y-visible">

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <Script
                id="schema-pattaya"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaCity) }}
            />

            <div className="hidden lg:block">
                <FloatingNavigation sections={navigationSections} />
            </div>

            <div className="lg:hidden">
                <MobileNavigation sections={navigationSections} />
            </div>

            {/* Hero Section */}
            <SectionWrapper
                id="hero-section"
                as="header"
                ariaLabel="Hero section with main heading and call-to-action"
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >

                {/* Hero Content */}
                <div className={`relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6`}>
                    <p className="font-display text-5xl sm:text-6xl lg:text-8xl font-bold mb-6 text-gradient leading-tight">
                        The <br />
                        Luxury Booths
                    </p>

                    {/* ✅ City Based H1 */}
                    <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gradient leading-tight">
                        Luxury Photo Booth Rental in Pattaya for Weddings, Corporate & VIP Events
                    </h1>

                    {/* ✅ City Based Hero Paragraph */}
                    <p className="text-lg sm:text-xl lg:text-xl mb-8 text-gray-300 max-w-5xl mx-auto leading-relaxed">
                        Looking for a <span className="text-white font-semibold">Photo Booth rental in Pattaya</span>?
                        We deliver Premium Vogue Magazine cover prints, mirror selfie experiences and vintage photo booth setups that
                        instantly elevate any event.
                    </p>

                    {/* ✅ Local Proof line */}
                    <p className="text-lg sm:text-xl lg:text-xl mb-8 text-gray-300 max-w-5xl mx-auto leading-relaxed">
                        Designed for high-end weddings, celebrity-style parties, corporate activations, brand launches, and VIP celebrations,
                        with premium photo prints guests can take home as keepsakes.
                        {areasText ? (
                            <span className="block mt-2 text-gray-400 text-base sm:text-lg">
                                Potential event locations around Pattaya include {areasText}
                            </span>
                        ) : null}
                    </p>

                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-center mb-6 text-gray-200">
                        Premium Magazine, Mirror & Vintage Photo Booth Experiences in Pattaya
                    </h2>

                    <HeroClient />
                </div>
            </SectionWrapper>

            {/* Conversion Features Section */}
            <SectionWrapper
                id="features-section"
                ariaLabel="Interactive features to try before booking"
                className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-b from-black to-gray-900"
            >
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display text-3xl sm:text-5xl font-bold text-center mb-12 sm:mb-16 text-gradient">
                        Try Before You Book in {cityData.name}
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 sm:gap-12 mb-12 sm:mb-16">
                        <div>
                            <article>
                                <AvailabilityChecker />
                            </article>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Products Section */}
            <CityProductsSection citySlug="pattaya" cityName={cityData.name} />

            {/* Pattaya Destination Wedding & Resort Experiences */}
            <SectionWrapper
                id="pattaya-event-experiences"
                ariaLabel="Photo booth experiences for Pattaya destination weddings and resort celebrations"
                className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-b from-black via-gray-900/40 to-black"
            >
                <div className="max-w-6xl mx-auto">

                    <div className="max-w-3xl mx-auto text-center mb-14">
                        <p className="uppercase tracking-[0.3em] text-sm text-gold mb-4">
                            Pattaya Destination Celebrations
                        </p>

                        <h2 className="font-display text-3xl sm:text-5xl font-bold text-gradient mb-6">
                            Photo Booth Experiences for Pattaya Weddings & Celebrations
                        </h2>

                        <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                            Pattaya is a destination to consider for resort celebrations,
                            private gatherings and wedding events. In these settings,
                            entertainment should complement the atmosphere of the occasion
                            while giving guests something memorable to take home.
                            A premium photo booth can add an interactive element to
                            wedding receptions, celebrations and private events.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div className="glass-enhanced border border-gold/20 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                                Destination Weddings
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Wedding photo booth experiences can be incorporated into
                                welcome celebrations, wedding receptions and evening
                                functions. Personalised magazine covers, couple names,
                                wedding dates and coordinated design elements can make
                                the experience feel connected to the celebration.
                            </p>
                        </div>

                        <div className="glass-enhanced border border-gold/20 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                                Resort Celebrations
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Resort events often bring together guests across different
                                parts of a celebration. Booth placement should complement
                                the event layout, available space and guest movement,
                                whether the experience is planned for a reception,
                                ballroom or private function.
                            </p>
                        </div>

                        <div className="glass-enhanced border border-gold/20 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                                Private Parties & Social Events
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Birthdays, anniversaries, milestone celebrations and
                                private gatherings can use interactive photography
                                as a shared guest activity. Instant prints and
                                personalised designs give attendees a physical
                                keepsake from the occasion.
                            </p>
                        </div>

                        <div className="glass-enhanced border border-gold/20 rounded-2xl p-6 sm:p-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                                Beachside & Hospitality Events
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                Events in open-air or beachside settings need additional
                                consideration for lighting, weather exposure, surface
                                conditions, power access and equipment protection.
                                The final booth arrangement should be planned around
                                the actual venue environment.
                            </p>
                        </div>

                    </div>

                    <p className="text-center text-gray-500 text-sm mt-10 max-w-3xl mx-auto">
                        International bookings in Pattaya are subject to individual
                        availability and confirmation of travel, staffing, venue
                        conditions and event logistics.
                    </p>

                </div>
            </SectionWrapper>

            {/* Event Gallery Section */}
            <SectionWrapper
                id="gallery-section"
                ariaLabel="Photo gallery of past events"
                className="py-16 sm:py-20 px-4 sm:px-6"
            >
                <div className="max-w-7xl mx-auto">
                    <h2 className="font-display text-3xl sm:text-5xl font-bold text-center mb-12 sm:mb-16 text-gradient">
                        Photo Booth Experiences Gallery
                    </h2>

                    <div className="columns-2 sm:columns-3 gap-3 space-y-3">
                        {galleryImages.map((image) => (
                            <div
                                key={image.id}
                                className="w-full break-inside-avoid cursor-pointer overflow-hidden rounded-lg border border-white/10 hover:border-gold/50 transition"
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    width={300}
                                    height={450}
                                    sizes="(max-width: 768px) 50vw, 182px"
                                    className="w-full h-auto rounded-lg"
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <a
                            href="/gallery"
                            aria-label="View the full photo booth gallery"
                            className="inline-block border-purple-400 rounded-xl border-2 mx-4 sm:mx-24 py-5 px-8 mt-3 text-xl text-purple-400 hover:bg-purple-500 hover:text-black bg-transparent shadow-xs dark:bg-input/30 dark:border-input dark:hover:bg-input/50 transition-colors"
                        >
                            View Gallery
                        </a>
                    </div>
                </div>
            </SectionWrapper>

            {/* Why Choose Us Section */}
            <div>
                <SectionWrapper
                    id="why-choose-us-section"
                    ariaLabel="Reasons to choose The Luxury Booths"
                    className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-r from-purple-900/20 to-blue-900/20"
                >
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                            <div className="">
                                <div>
                                    <h2 className="font-display text-3xl sm:text-5xl font-bold mb-8 text-gradient">
                                        Why Choose The Luxury Booths
                                    </h2>

                                    <div className="space-y-6">
                                        {[
                                            {
                                                icon: Award,
                                                title: "Premium Quality",
                                                desc: "Professional-grade equipment and instant high-quality prints",
                                            },
                                            { icon: Users, title: "Expert Team", desc: "Experienced photographers and event specialists" },
                                            {
                                                icon: Zap,
                                                title: "Instant Results",
                                                desc: "Get your magazine covers printed in just 30 seconds",
                                            },
                                            { icon: Star, title: "Client Feedback", desc: "Explore feedback and event experiences from our clients" },
                                        ].map((item, index) => (
                                            <div key={index}>
                                                <div className="flex items-start space-x-4">
                                                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-enhanced flex items-center justify-center shrink-0">
                                                        <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-lg sm:text-xl font-bold mb-2 font-display">{item.title}</h3>
                                                        <p className="text-gray-400 text-sm sm:text-base">{item.desc}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <p className="text-gray-400 mt-6 text-sm sm:text-base">
                                        International event enquiries are welcome. Pattaya availability, travel and logistics are confirmed individually.
                                    </p>

                                    <div className="mt-8 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                                        <div className="flex">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className="h-5 w-5 sm:h-6 sm:w-6 text-gold fill-current"
                                                    aria-label={`Rating star ${i + 1}`}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-base sm:text-lg font-semibold">Client reviews and event feedback</span>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="relative">
                                    <div className="glass-enhanced rounded-2xl p-6 sm:p-8 scale-on-hover gpu-accelerated">
                                        <Image
                                            src="/photo-booth-team.webp"
                                            alt="The Luxury Booths event team"
                                            loading="lazy"
                                            width={800}
                                            height={600}
                                            className="w-full h-48 sm:h-64 object-cover rounded-xl mb-6"
                                        />
                                        <div className="text-center">
                                            <div className="flex justify-center mb-4">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 text-gold fill-current" />
                                                ))}
                                            </div>
                                            <p className="text-base sm:text-lg italic text-gray-300 mb-4">
                                                “From the first interaction to the final print, everything was flawless.
                                                Our guests couldn’t stop talking about the magazine-style photos - truly unforgettable.”
                                            </p>
                                            <div className="font-semibold text-sm sm:text-base">Ankit Verma</div>
                                            <div className="text-xs sm:text-sm text-gray-400">
                                                Birthday Event
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>

            {/* What Our Clients Say */}
            <SectionWrapper
                id="testimonials-section"
                ariaLabel="Customer testimonials and reviews"
                className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-r from-purple-900/20 to-blue-900/20"
            >
                <div className="max-w-7xl mx-auto">

                    <p className="text-center text-gray-400 text-sm mb-6">
                        These client reviews are from events delivered in India.
                        They demonstrate our experience and service quality and are not
                        Thailand-specific event testimonials.
                    </p>

                    <TestimonialCarousel />
                </div>
            </SectionWrapper>

            {/* Testominials  */}
            <section className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-black">

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.15),transparent_35%)]"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]"></div>

                <div className="relative z-10 max-w-7xl mx-auto">

                    <div className="text-center mb-20">

                        <p className="uppercase tracking-[0.35em] text-sm text-gold mb-5">
                            Brand & Event Experience
                        </p>

                        <h2 className="font-display text-4xl sm:text-6xl font-bold text-white leading-tight mb-6">
                            Destination Weddings & Resort <br /> Celebrations in Pattaya
                        </h2>

                        <p className="max-w-4xl mx-auto text-gray-400 text-lg leading-relaxed">
                            The Luxury Booths creates magazine photo booth experiences for
                            corporate events, luxury weddings, banquets, exhibitions,
                            private celebrations, and event management companies. Based in India,
                            we welcome international enquiries, including events in Pattaya, subject
                            to availability and confirmed travel, staffing, venue and logistics arrangements.
                        </p>

                    </div>

                    <div className="mb-24">

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">

                            {[
                                {
                                    name: "SimCorp",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1780954596/Testimony-3.webp",
                                },
                                {
                                    name: "ZANA Resorts",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1780954596/Testimony.webp",
                                },
                                {
                                    name: "TAAZAA",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1780954596/Testimony-4.webp",
                                },
                                {
                                    name: "Blooms Event",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1780954596/Testimony-2.webp",
                                },
                                {
                                    name: "nMorphis",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1780954596/Testimony-5.webp",
                                },
                                {
                                    name: "Arora Clinic",
                                    logo: "https://res.cloudinary.com/dpnykjono/image/upload/v1781003887/Testimony-6.webp"
                                }

                            ].map((brand, index) => (

                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 backdrop-blur-2xl p- flex items-center justify-center hover:border-gold/40 transition-all duration-500"
                                >

                                    <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="relative z-10 flex flex-col items-center justify-center text-center">
                                        <img src={brand.logo} alt={brand.name} className="h-52 rounded-lg mt-3 object-contain opacity-80 group-hover:opacity-100 transition duration-500 mb-4" />
                                        <p className="text-sm sm:text-base font-medium tracking-wide text-gray-300 group-hover:text-white transition-colors duration-500 "> {brand.name} </p> </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    <div className="text-center mb-16">

                        <p className="uppercase tracking-[0.35em] text-sm text-purple-300 mb-5">
                            Company-Wide Event Experiences
                        </p>

                        <h2 className="font-display text-4xl sm:text-6xl font-bold text-white mb-6">
                            Experiences Guests <br />
                            Actually Remember
                        </h2>

                        <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed">
                            Explore examples of photo booth experiences and event activations from our company-wide portfolio.
                            These visuals are not presented as Pattaya-specific events or testimonials.
                        </p>

                    </div>

                    <div className="max-w-5xl mx-auto mt-24 text-center">

                        <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-8">
                            Premium Magazine Photo Booth Experiences Across India
                        </h3>

                        <p className="text-lg text-gray-400 leading-relaxed">
                            The Luxury Booths specializes in luxury magazine photo booth experiences
                            for weddings, corporate events, banquets, exhibitions, luxury parties,
                            and private celebrations. Our India-based team works with event planners,
                            hospitality venues, corporate organizations, and wedding agencies to create
                            high-engagement guest experiences. International enquiries, including Pattaya,
                            are considered subject to availability and confirmed logistics.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mt-10">

                            <a
                                href="/magazine-photo-booth"
                                className="px-5 py-3 rounded-full border border-gold/20 text-gray-200 hover:border-gold/50 transition"
                            >
                                Magazine Booth
                            </a>

                            <a
                                href="/mirror-selfie-booth"
                                className="px-5 py-3 rounded-full border border-white/10 text-gray-200 hover:border-purple-400 transition"
                            >
                                Mirror Booth
                            </a>

                            <a
                                href="/photo-booth-for-weddings"
                                className="px-5 py-3 rounded-full border border-white/10 text-gray-200 hover:border-blue-400 transition"
                            >
                                For Weddings
                            </a>

                        </div>

                    </div>

                </div>


            </section>

            {/* About Us Section */}
            <div>
                <SectionWrapper
                    id="about-section"
                    ariaLabel="Information about Magazine Photo Booth"
                    className="py-16 sm:py-20 px-4 sm:px-6"
                >
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-0 items-center">
                            <div className="">
                                <div>
                                    <Image
                                        src="https://res.cloudinary.com/dpnykjono/image/upload/v1769712833/simcorp_przalj.webp"
                                        alt="About Us"
                                        width={208}
                                        height={208}
                                        loading="lazy"
                                        className="w-full sm:w-80 h-full object-cover rounded-2xl glass-enhanced"
                                    />
                                </div>
                            </div>

                            <div>
                                <div>
                                    <h2 className="font-display text-5xl font-bold text-center mb-8 text-gradient">About Us</h2>
                                    <p className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed text-center">
                                        We're passionate about creating unforgettable moments. Our team of professional photographers and
                                        event specialists brings years of experience to make your event extraordinary.
                                    </p>
                                    <p className="text-base sm:text-lg text-gray-300 mb-4 leading-relaxed text-center">
                                        From intimate weddings to large corporate events, our magazine photo booth experience is designed
                                        to turn guests into cover stars and create memorable keepsakes.
                                    </p>

                                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-center">
                                        Based in India, The Luxury Booths welcomes international event enquiries for Pattaya.
                                        Travel, venue requirements, staffing, equipment and availability are confirmed individually.
                                    </p>

                                    <div className="space-y-4 text-center flex items-center flex-col justify-center mt-6">
                                        <div className="flex items-center space-x-4">
                                            <div className="w-3 h-3 bg-gold rounded-full"></div>
                                            <span className="text-sm sm:text-base">Founded in 2024</span>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                                            <span className="text-sm sm:text-base">Event Experience</span>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                                            <span className="text-sm sm:text-base">Premium Event Service</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>

            {/* ✅ Available Cities (City Landing Page) */}
            <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-center text-gradient mb-4">
                        Luxury Photo Booth Rental by City
                    </h2>

                    <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10 text-base sm:text-lg">
                        Choose your city to explore luxury photo booth rental options including Magazine Photo Booth, Mirror Selfie Booth,
                        and Vintage Photo Booth - with instant premium prints and complete event-ready setup.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                        {cities.map((city) => city.current ? (
                            <span
                                key={city.slug}
                                aria-current="page"
                                className="px-4 py-2 rounded-full border border-gold/60 glass text-white text-sm sm:text-base"
                            >
                                {city.name}
                            </span>
                        ) : (
                            <Link
                                key={city.slug}
                                href={`/photo-booth-rental-in-${city.slug}`}
                                className="px-4 py-2 rounded-full border border-gold/30 glass text-gray-200 hover:text-white hover:border-gold/60 hover:neon-glow transition-all text-sm sm:text-base"
                            >
                                {city.name}
                            </Link>
                        ))}
                    </div>

                    {/* ✅ Optional: Small SEO line */}
                    <p className="text-center text-gray-400 text-sm sm:text-base mt-8">
                        Serving premium events in weddings, corporate activations, exhibitions, celebrity parties, and VIP celebrations.
                    </p>
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="max-w-4xl mx-auto text-center">

                    <h2 className="font-display text-4xl font-bold mb-6">
                        Luxury Wedding Photo Booth Experiences
                    </h2>

                    <p className="text-lg text-gray-300 leading-relaxed">
                        Looking for a luxury wedding photo booth experience?
                        Discover magazine booths, mirror booths, instant photography,
                        and guest engagement ideas designed specifically for premium weddings.
                    </p>

                    <Link
                        href="/photo-booth-for-weddings"
                        className="inline-flex mt-8 rounded-full border border-gold/30 px-6 py-3 hover:border-gold/60"
                    >
                        Explore Wedding Experiences
                    </Link>

                </div>
            </section>

            {/* FAQs & Logistics Section */}
            <section id="faq-section" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-gray-900/10 to-transparent">
                <div className="max-w-4xl mx-auto">
                    <h3 className="font-display text-5xl font-bold text-center mb-16 text-gradient">
                        Frequently Asked Questions
                    </h3>

                    <Accordion type="single" collapsible className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                            >
                                <AccordionItem value={`faq-${index}`} className="glass-enhanced px-6 border-gray-700/50">
                                    <AccordionTrigger className="text-gray-100 hover:text-gray-300 font-semibold py-4">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-gray-200/80 pb-4">{faq.answer}</AccordionContent>
                                </AccordionItem>
                            </div>
                        ))}
                    </Accordion>
                </div>
            </section>


            {/* Footer */}
            <footer
                id="contact-section"
                className="py-8 sm:py-12 px-4 sm:px-6 bg-gray-900 border-t border-gray-800"
                role="contentinfo"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
                        <div className="sm:col-span-2 lg:col-span-1">
                            <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 text-gradient">The Luxury Booths</h3>
                            <p className="text-gray-400 mb-4 text-sm sm:text-base">
                                The Luxury Booths creates premium photo booth experiences for weddings, corporate events and celebrations. International enquiries, including Pattaya, are subject to availability and confirmed logistics.
                            </p>

                            <div className="flex space-x-4">
                                {[
                                    {
                                        name: "facebook",
                                        url: "https://www.facebook.com/profile.php?id=61570489859940",
                                        icon: <Facebook className="w-5 h-5" />,
                                        color: "hover:text-blue-500",
                                    },
                                    {
                                        name: "instagram",
                                        url: "https://www.instagram.com/theluxurybooths",
                                        icon: <Instagram className="w-5 h-5" />,
                                        color: "hover:text-pink-500",
                                    },
                                    {
                                        name: "twitter",
                                        url: "https://twitter.com",
                                        icon: <X className="w-5 h-5" />,
                                        color: "hover:text-sky-400",
                                    },
                                    {
                                        name: "linkedin",
                                        url: "https://www.linkedin.com/in/theluxurybooths",
                                        icon: <Linkedin className="w-5 h-5" />,
                                        color: "hover:text-blue-600",
                                    },
                                ].map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit our ${social.name} page`}
                                        className={`w-10 h-10 glass rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer hover:neon-glow ${social.color}`}
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4 text-sm sm:text-base">Services</h4>
                            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                                <li>
                                    <Link href={`/magazine-photo-booth`} className="hover:text-white transition-colors">
                                        Magazine Photo Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`/mirror-selfie-booth`} className="hover:text-white transition-colors">
                                        Mirror Selfie Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`/vintage-photo-booth`} className="hover:text-white transition-colors">
                                        Vintage Photo Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/mirror-photo-booth" className="hover:text-white transition-colors">
                                        Mirror Photo Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/strip-photo-booth" className="hover:text-white transition-colors">
                                        Strip Photo Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/butterfly-drone" className="hover:text-white transition-colors">
                                        Butterfly Drone
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/" className="hover:text-white transition-colors">
                                        Polaroid Photo Booth (coming soon)
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4 text-sm sm:text-base">Company</h4>
                            <ul className="space-y-2 text-gray-400 text-sm sm:text-base">
                                <li>
                                    <Link href={`${seoCityUrl}#hero-section`} className="hover:text-white transition-colors">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`/products`} className="hover:text-white transition-colors">
                                        Product
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`${seoCityUrl}#about-section`} className="hover:text-white transition-colors">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`${seoCityUrl}#testimonials-section`} className="hover:text-white transition-colors">
                                        Reviews
                                    </Link>
                                </li>
                                <li>
                                    <Link href={`/blog`} className="hover:text-white transition-colors">
                                        Blog
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4 text-sm sm:text-base">Contact</h4>
                            <div className="space-y-2 text-gray-400 text-sm sm:text-base">
                                <p>
                                    <a href="tel:+919266037002">📞 +91-9266037002</a>
                                </p>
                                <p className="flex flex-row">
                                    <a href="mailto:enquiry@theluxurybooths.com">✉️ enquiry@theluxurybooths.com</a>
                                </p>
                                <p><a href="https://maps.app.goo.gl/3XDsYrDYf6ModdjA8">📍 Sector 73, Noida, Basi Bahuddin Nagar, Uttar Pradesh 201301</a></p>

                                {/* ✅ City Serving note */}
                                <p className="text-xs sm:text-sm text-gray-500">
                                    International event enquiries - Pattaya availability and logistics confirmed individually
                                </p>
                            </div>
                        </div>
                    </div>

                    <FooterClientTwo />
                </div>

                <div className="py-9 sm:hidden">
                    <span></span>
                </div>
            </footer>

            <WhatsAppCTA />
        </main>
    )
}
