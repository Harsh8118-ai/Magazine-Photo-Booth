
import Link from "next/link"
import Image from "next/image"
import {
    ArrowLeft,
    Camera,
    Zap,
    Users,
    Star,
    MapPin,
    Facebook,
    Instagram,
    X,
    Linkedin,
} from "lucide-react"

import FooterClientTwo from "@/components/hero/footer.client-2"
import MiddleOneSection from "@/components/products/magazine-photo-booth/middle-1.client-thailand"
import MiddleTwoSection from "@/components/products/magazine-photo-booth/middle-2.client"
import FloatingPricingButton from "@/components/floating-pricing-button"

export default function MagazineThailand() {

    const cityName = "Thailand"
    const locationText = cityName

    const destinations = [
        {
            slug: "bangkok",
            name: "Bangkok",
            description: "Magazine Photo Booth experiences for luxury weddings, corporate events and brand activations.",
        },
        {
            slug: "phuket",
            name: "Phuket",
            description: "Editorial-style photo experiences for destination weddings, beachfront celebrations and resort events.",
        },
        {
            slug: "pattaya",
            name: "Pattaya",
            description: "Premium photo booth entertainment for private parties, corporate gatherings and celebrations.",
        },
        {
            slug: "chiang-mai",
            name: "Chiang Mai",
            description: "Magazine-inspired guest experiences for elegant weddings and exclusive events.",
        },
        {
            slug: "koh-samui",
            name: "Koh Samui",
            description: "Memorable magazine-cover experiences for luxury island weddings and resort celebrations.",
        },
    ]

    const eventTypes = [
        {
            title: "Destination Weddings & Receptions",
            description:
                "Create a distinctive guest experience for destination weddings, wedding receptions and multi-day celebrations in Thailand.",
        },
        {
            title: "Corporate Events & Brand Activations",
            description:
                "Bring branded magazine-cover experiences to product launches, corporate gatherings, exhibitions and promotional activations.",
        },
        {
            title: "Luxury Hotels & Resort Events",
            description:
                "Add an engaging editorial-style attraction to private resort celebrations, hospitality events and exclusive gatherings.",
        },
        {
            title: "Private Parties & VIP Celebrations",
            description:
                "Make birthdays, anniversaries and private celebrations more memorable with personalised magazine-cover keepsakes.",
        },
    ]

    const features = [
        {
            icon: Star,
            title: "Editorial Magazine Covers",
            description:
                "Give guests the opportunity to become the stars of their own magazine-inspired cover with a premium editorial aesthetic.",
        },
        {
            icon: Zap,
            title: "Instant Premium Prints",
            description:
                "Turn memorable event moments into tangible magazine-cover keepsakes that guests can take home.",
        },
        {
            icon: Camera,
            title: "Professional Photography",
            description:
                "Create polished portraits with professional photography, considered lighting and carefully designed compositions.",
        },
        {
            icon: Users,
            title: "Interactive Guest Experience",
            description:
                "Bring guests together through an engaging photo experience designed for participation, sharing and lasting memories.",
        },
    ]

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://theluxurybooths.com",
            },
            {
                "@type": "ListItem",
                position: 2,
                name: "Magazine Photo Booth",
                item: "https://theluxurybooths.com/magazine-photo-booth",
            },
            {
                "@type": "ListItem",
                position: 3,
                name: `${cityName}`,
                item: `https://theluxurybooths.com/magazine-photo-booth/${cityName?.toLowerCase()}`,
            },
        ],
    };

    return (<>

        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        <main className="min-h-screen bg-black text-white">
            {/* Header with back button */}
            <div className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3">
                    <Link
                        href="/products"
                        className="flex items-center text-gold hover:text-yellow-300 transition-colors"
                        aria-label="Back"
                    >
                        <ArrowLeft size={20} />
                        <span className="hidden sm:block">Back</span>
                    </Link>
                    <p className="text-lg sm:text-3xl font-display text-center font-bold text-gradient">
                        Magazine Photo Booth in {cityName}
                    </p>
                    <div className="" />
                </div>
            </div>

            {/* Hero Section */}
            <section className="pt-24 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-b from-gold/20 to-transparent opacity-50" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <p className="text-gold uppercase tracking-[0.25em] text-xs sm:text-sm font-semibold text-center mb-5">
                        The Luxury Booths · International Experiences
                    </p>

                    {/* ✅ Dynamic H1 with City */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 text-center text-balance text-gradient">
                        Magazine Photo Booth Rental in {cityName}
                    </h1>

                    {/* ✅ Dynamic paragraph with City */}
                    <p className="text-lg sm:text-xl text-gray-300 text-center max-w-4xl mx-auto mb-3 text-balance">
                        Discover the luxury <strong>Magazine Photo Booth</strong> experience by <strong>The Luxury
                            Booths</strong>, designed for destination weddings, corporate events and
                        exclusive celebrations in <strong>{cityName}</strong>.
                    </p>
                    <p className="text-lg sm:text-xl text-gray-300 text-center max-w-3xl mx-auto mb-8 text-balance">
                        Transform your guests into editorial-style magazine cover stars with professional photography, premium cover designs and memorable printed keepsakes.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="https://wa.me/9266037002?text=Hi!%20I%E2%80%99m%20interested%20in%20booking%20The%20Magazine%20Photo%20Booth%20in%20Thailand%20for%20an%20upcoming%20event.%20Please%20share%20availability%2C%20packages%2C%20and%20pricing%20details.&utm_source=website&utm_medium=whatsapp&utm_campaign=booking_inquiry"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-7 py-3 rounded-full bg-gold text-black font-semibold hover:bg-yellow-300 transition-colors"
                        >
                            Enquire for Your Event
                        </a>

                        <Link
                            href="#experience"
                            className="px-7 py-3 rounded-full border border-gold/40 text-white hover:border-gold hover:text-gold transition-colors"
                        >
                            Explore the Experience
                        </Link>
                    </div>

                    {/* Use Cases Section */}
                    <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
                        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-start sm:gap-12 lg:gap-20">
                            {/* Left Image */}
                            <div className="w-full sm:w-auto flex justify-center sm:justify-start mb-8 sm:mb-0">
                                <div className="relative rounded-xl overflow-hidden glass-enhanced border border-gold/30">
                                    <Image
                                        src="/magazine-photo-booth.webp"
                                        alt={`magazine-photo-booth in ${locationText}`}
                                        width={400}
                                        height={500}
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 400px"
                                        priority
                                    />
                                </div>
                            </div>

                            {/* Right Highlights */}
                            <div className="w-full sm:w-auto flex-1">
                                <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6 text-gradient text-center sm:text-left">
                                    Trusted Magazine Photo Booth Rental in {cityName}
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {eventTypes.map((item) => (
                                        <div
                                            key={item.title}
                                            className="glass-enhanced p-6 rounded-xl border border-gold/20 hover:border-gold/50 transition-all"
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
                        </div>
                        <div className="mt-5 max-w-5xl text-center mx-auto">
                            <p className="text-lg sm:text-xl text-gray-300 mb-8 ">
                                Our Vogue Magazine Photo Booth is designed for events where presentation, branding, and guest experience truly
                                matter. With editorial-style visuals and luxury execution, it delivers a Vogue magazine photo booth
                                experience for premium events in {cityName}.
                            </p>

                            {/* ✅ City-based + fallback for India */}
                            {cityName ? (
                                <p className="text-lg sm:text-xl text-gray-300 mb-8 ">
                                    Serving {cityName} and nearby areas with premium on-site setup, professional execution, and instant
                                    magazine-cover prints for weddings, corporate events, exhibitions, and private parties.
                                </p>
                            ) : (
                                <p className="text-lg sm:text-xl text-gray-300 mb-8">
                                    Available across Noida, Delhi NCR, Gurugram, Jaipur, Udaipur, Agra, and nearby cities. Our team travels
                                    pan-India for premium weddings, corporate events, and exhibitions.
                                </p>
                            )}

                            <p className="text-lg sm:text-xl text-gray-300 mb-8">
                                Trusted for premium weddings and corporate events across {cityName} venues, banquet halls, and luxury farmhouses.
                            </p>

                            <p className="text-center  text-gold/80 italic mt-12">
                                With customizable layouts, premium materials, and professional execution, our magazine photo booth adapts
                                effortlessly to different event styles and themes across {locationText}.
                            </p>
                        </div>
                    </section>
                </div>
            </section>

            {/* Quote Section */}
            <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-gold/10 via-transparent to-gold/10">
                <div className="max-w-3xl mx-auto text-center animate-fade-up">
                    <p className="text-3xl sm:text-4xl font-display font-bold text-gold mb-6 text-balance">
                        "Step Inside. Become the Cover Star."
                    </p>
                    <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-4">
                        Our magazine photo booth doesn't just capture moments, it creates iconic, celebrity-style magazine covers that
                        guests will cherish and share for years to come.
                    </p>
                    <p className="text-gold/80 italic">The perfect blend of luxury, fun, and unforgettable memories.</p>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-display font-bold mb-12 text-center text-gradient">
                        Why Choose Our Magazine Booth
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon
                            return (
                                <div
                                    key={index}
                                    className="glass-enhanced p-6 rounded-lg border border-gold/20 hover:border-gold/50 transition-all duration-500 hover:-translate-y-2"
                                >
                                    <Icon className="size-8 sm:size-10 text-gold mb-4 transition-colors group-hover:text-yellow-300" />
                                    <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-400">{feature.description}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Middle Sections */}
            <div id="pricing">
                <MiddleOneSection />
            </div>

            {/* Avaiable Cities  */}
            <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <MapPin className="text-gold" size={22} />

                        <span className="text-gold uppercase tracking-widest text-sm font-semibold">
                            Thailand Destinations
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-center text-gradient mb-4">
                        Magazine Photo Booth Across Thailand
                    </h2>

                    <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10 text-base sm:text-lg">
                        Explore our destination-specific Magazine Photo Booth pages
                        covering Thailand's leading locations for destination weddings,
                        corporate events, exhibitions and premium celebrations.
                    </p>

                    <div className="flex flex-wrap justify-center gap-3">
                        {destinations.map((destination) => (
                            <Link
                                key={destination.slug}
                                href={`/magazine-photo-booth/${destination.slug}`}
                                className="px-4 py-3 rounded-full border border-gold/30 glass text-gray-200 hover:text-white hover:border-gold/60 hover:neon-glow transition-all text-sm sm:text-base"
                            >
                                {destination.name}
                            </Link>
                        ))}
                    </div>

                    <p className="text-center text-gray-400 text-sm sm:text-base mt-8">
                        Explore Magazine Photo Booth experiences for weddings, corporate
                        activations, resort events and private celebrations across Thailand.
                    </p>

                    <div className="text-center mt-6">
                        <Link
                            href="/photo-booth-rental-in-thailand"
                            className="text-gold hover:text-yellow-300 underline underline-offset-4 transition-colors"
                        >
                            Explore all luxury photo booth services in Thailand
                        </Link>
                    </div>
                </div>
            </section>


            <MiddleTwoSection />

            {/* Footer */}
            <footer
                id="contact-section"
                className="py-16 sm:py-12 sm:pt-20 px-4 sm:px-6 bg-gray-900 border-t border-gray-800"
                role="contentinfo"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
                        <div className="sm:col-span-2 lg:col-span-1">
                            <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 text-gradient">
                                The Luxury Booths
                            </h3>
                            <p className="text-gray-400 mb-4 text-sm sm:text-base">
                                The Luxury Booths is a luxury photo booth experience brand for premium weddings,
                                corporate events, and VIP celebrations.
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
                                    <Link href="/magazine-photo-booth" className="hover:text-white transition-colors">
                                        Magazine Photo Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/mirror-selfie-booth" className="hover:text-white transition-colors">
                                        Mirror Selfie Booth
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/vintage-photo-booth" className="hover:text-white transition-colors">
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
                                    <Link href="/#hero-section" className="hover:text-white transition-colors">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#products" className="hover:text-white transition-colors">
                                        Products
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#about-section" className="hover:text-white transition-colors">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#testimonials-section" className="hover:text-white transition-colors">
                                        Reviews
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
                            </div>
                        </div>
                    </div>
                    <FloatingPricingButton />
                    <FooterClientTwo />
                </div>

                <div className="py-9 sm:hidden">
                    <span />
                </div>
            </footer>
        </main></>
    )
}
