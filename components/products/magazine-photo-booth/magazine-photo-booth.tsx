import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Camera, Zap, Users, Star, Facebook, Instagram, X, Linkedin } from "lucide-react"
import MiddleOneSection from "./middle-1.client"
import MiddleTwoSection from "./middle-2.client"
import FooterClientTwo from "@/components/hero/footer.client-2"
import FloatingPricingButton from "@/components/floating-pricing-button"

export default function MagazinePhotoBooth() {

  const features = [
    {
      icon: Star,
      title: "Vogue-Style Editorial Look",
      description: "A luxury Vogue magazine photo booth style setup with premium lighting and cover-worthy frames",
    },
    {
      icon: Zap,
      title: "Instant Prints",
      description: "High-quality magazine cover prints delivered in 30 seconds",
    },
    {
      icon: Camera,
      title: "Professional Photography",
      description: "Expert photographers ensuring picture-perfect moments",
    },
    {
      icon: Users,
      title: "Unlimited Sessions",
      description: "All your guests can become cover stars throughout the event",
    },
  ]

  const cities = [
    { slug: "delhi", name: "Delhi", state: "Delhi" },
    { slug: "ghaziabad", name: "Ghaziabad", state: "Uttar Pradesh" },
    { slug: "noida", name: "Noida", state: "Uttar Pradesh" },
    { slug: "gurugram", name: "Gurugram", state: "Haryana" },
    { slug: "faridabad", name: "Faridabad", state: "Haryana" },
    { slug: "ahmedabad", name: "Ahmedabad", state: "Gujarat" },
    { slug: "jaipur", name: "Jaipur", state: "Rajasthan" },
    { slug: "udaipur", name: "Udaipur", state: "Rajasthan" },
    { slug: "mumbai", name: "Mumbai", state: "Maharashtra" },
    { slug: "pune", name: "Pune", state: "Maharashtra" },
    { slug: "bangalore", name: "Bangalore", state: "Karnataka" }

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
        name: "Products",
        item: `https://theluxurybooths.com/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Magazine Photo Booth",
        item: "https://theluxurybooths.com/magazine-photo-booth",
      },
    ],
  };

  const whatsappUrl = `https://wa.me/9266037002?text=${encodeURIComponent(
    `Hi! I’m interested in booking The Magazine Photo Booth for an upcoming event. Please share availability, packages, and pricing details.`
  )}&utm_source=website&utm_medium=whatsapp&utm_campaign=booking_inquiry`

  return (<>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
    />

    <main className="min-h-screen bg-black text-white">

      {/* Header with back button */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-3">
          <Link href="/products" className="flex items-center  text-gold hover:text-yellow-300 transition-colors">
            <ArrowLeft size={20} />
            <span className="hidden sm:block">Back</span>
          </Link>
          <p className="text-xl sm:text-3xl font-display text-center font-bold text-gradient">
            Magazine Photo Booth
          </p>
          <div className="w-20" />
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-24 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-gold/20 to-transparent opacity-50" />

        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 text-center text-balance text-gradient">
            Magazine Photo Booth Rental In Delhi NCR
          </h1  >

          {/* ✅ Dynamic paragraph with City */}
          <p className="text-lg sm:text-xl text-gray-300 text-center max-w-4xl mx-auto mb-2 text-balance">
            The Luxury Booths provides premium <strong>Vogue Magazine Photo Booth Rental in Delhi NCR.</strong>
          </p>
          <p className="text-lg sm:text-xl text-gray-300 text-center max-w-3xl mx-auto mb-8 text-balance">
            Transform your guests into Vogue-style magazine cover stars with instant, high-quality prints they'll treasure
            forever.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={whatsappUrl}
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

          {/* Use Cases Section - Magazine Theme */}
          <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-start sm:gap-12 lg:gap-20">
              {/* Left Image */}
              <div className="w-full sm:w-auto flex justify-center sm:justify-start mb-8 sm:mb-0">
                <div className="relative rounded-xl overflow-hidden glass-enhanced border border-gold/30">
                  <Image
                    src="/magazine-photo-booth.webp"
                    alt="magazine-photo-booth in Delhi NCR"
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
                  Perfect for Every Premium Event in Delhi NCR
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    {
                      title: "Luxury Weddings & Receptions",
                      description:
                        "Create unforgettable keepsakes for your guests with celebrity-style magazine covers that perfectly complement premium wedding celebrations.",
                    },
                    {
                      title: "Corporate Events & Brand Launches",
                      description:
                        "Deliver high-impact brand engagement with custom magazine layouts designed for corporate events, product launches, and activations.",
                    },
                    {
                      title: "Exhibitions & Trade Shows",
                      description:
                        "Attract attention, increase footfall, and encourage social sharing with an interactive photo experience that stands out on the show floor.",
                    },
                    {
                      title: "Private Parties & Milestone Celebrations",
                      description:
                        "Add a premium entertainment element to birthdays, anniversaries, and milestone celebrations with a truly luxury photo experience.",
                    },
                  ].map((item, index) => (
                    <div
                      key={index} className="glass-enhanced p-6 rounded-xl border border-gold/20 hover:border-gold/50 transition-all">
                      <h3 className="text-xl font-semibold mb-3 text-gold">{item.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            <div className="mt-5">
              <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-5xl mx-auto text-center">
                Our Vogue Magazine Photo Booth is designed for events where presentation, branding, and guest experience truly matter.
                With editorial-style visuals and luxury execution, it delivers a Vogue Magazine Photo Booth experience for Premium Events across Delhi NCR.
              </p>
              <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-5xl mx-auto text-center">
                Available across Noida, Delhi NCR, Gurugram, Ahmedabad, Jaipur, Udaipur, Banglore, Pune and nearby cities.
                Our team travels pan-India for premium weddings, corporate events, and exhibitions.
              </p>
              <p className="text-center mx-auto text-gold/80 italic mt-12 max-w-5xl">
                With customizable layouts, premium materials, and professional execution, our magazine photo booth adapts effortlessly to different event styles and themes across Delhi NCR.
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
            Our magazine photo booth doesn't just capture moments-it creates iconic,
            celebrity-style magazine covers that guests will cherish and share for years to come.
          </p>
          <p className="text-gold/80 italic">
            The perfect blend of luxury, fun, and unforgettable memories.
          </p>
        </div>
      </section>

      {/* Features Section Web*/}
      <section className="hidden sm:block py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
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

      {/* Features Section Mobile*/}
      <section
        className="sm:hidden py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-r from-purple-900/20 to-blue-900/20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="">
              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-bold mb-8 text-gradient">Why Choose Us</h2>

                <div className="space-y-6">
                  {features.map((item, index) => (
                    <div
                      key={index}
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-enhanced flex items-center justify-center shrink-0">
                          <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold mb-2 font-display">{item.title}</h3>
                          <p className="text-gray-400 text-sm sm:text-base">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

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
                  <span className="text-base sm:text-lg font-semibold">5/5 from 200+ reviews</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* <MiddleOne /> */}
      <div id="pricing">
        <MiddleOneSection />
      </div>

      {/* Avaiable Cities  */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-transparent via-gold/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-center text-gradient mb-4">
            Available in These Cities
          </h2>

          <p className="text-center text-gray-300 max-w-3xl mx-auto mb-10 text-base sm:text-lg">
            We provide luxury magazine photo booth services with premium setup and instant Vogue-style prints across major cities in India.
            Select your city to see location-specific details.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/magazine-photo-booth/${city.slug}`}
                className="px-4 py-2 rounded-full border border-gold/30 glass text-gray-200 hover:text-white hover:border-gold/60 hover:neon-glow transition-all text-sm sm:text-base"
              >
                {city.name} <span className="text-gray-400">({city.state})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* <MiddleTwo /> */}
      <MiddleTwoSection />

      {/* Footer - Enhanced with legal links */}
      <footer
        id="contact-section"
        className="py-16 sm:py-12 sm:pt-20 px-4 sm:px-6 bg-gray-900 border-t border-gray-800"
        role="contentinfo"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 text-gradient">The Luxury Booths</h3>
              <p className="text-gray-400 mb-4 text-sm sm:text-base">
                The Luxury Booths is a luxury photo booth experience brand for premium weddings,
                corporate events, and VIP celebrations.
              </p>
              <div className="flex space-x-4">
                {[
                  { name: "facebook", url: "https://www.facebook.com/profile.php?id=61570489859940", icon: <Facebook className="w-5 h-5" />, color: "hover:text-blue-500" },
                  { name: "instagram", url: "https://www.instagram.com/theluxurybooths", icon: <Instagram className="w-5 h-5" />, color: "hover:text-pink-500" },
                  { name: "twitter", url: "https://twitter.com", icon: <X className="w-5 h-5" />, color: "hover:text-sky-400" },
                  { name: "linkedin", url: "https://www.linkedin.com/in/theluxurybooths", icon: <Linkedin className="w-5 h-5" />, color: "hover:text-blue-600" },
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
                  <Link href="/#hero-section"
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/#products"
                    className="hover:text-white transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/#testimonials-section"
                    className="hover:text-white transition-colors"
                  >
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
                <p><a href="tel:+919266037002">📞 +91-9266037002</a></p>
                <p className="flex flex-row"><a href="mailto:enquiry@theluxurybooths.com">✉️ enquiry@theluxurybooths.com</a></p>
                <p><a href="https://maps.app.goo.gl/3XDsYrDYf6ModdjA8">📍 Sector 73, Noida, Basi Bahuddin Nagar, Uttar Pradesh 201301</a></p>
              </div>
            </div>
          </div>
          <FloatingPricingButton />
          <FooterClientTwo />

        </div>
        <div className="py-9 sm:hidden"><span></span></div>
      </footer>
    </main>
  </>
  )
}
