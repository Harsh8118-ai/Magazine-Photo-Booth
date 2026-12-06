
"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type FormEvent } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  BriefcaseBusiness,
  Camera,
  Check,
  ChevronDown,
  Download,
  Image as ImageIcon,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Printer,
  QrCode,
  Sparkles,
  Users,
  Facebook,
  X,
} from "lucide-react"

import FooterClientTwo from "@/components/hero/footer.client-2"
import { WhatsAppCTA } from "@/components/whatsapp-cta"

const PAGE_URL =
  "https://theluxurybooths.com/magazine-photo-booth/for-corporate-events"

const WHATSAPP = "919266037002"
const PHONE = "+919266037002"
const EMAIL = "enquiry@theluxurybooths.com"

const makeWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`

const faqs = [
  {
    question: "What is a Magazine Photo Booth for a corporate event?",
    answer:
      "It is an interactive photo experience in which guests step into a life-size magazine frame and become the cover star of a personalised magazine-style photograph. The cover design can be planned around your company, campaign or event identity.",
  },
  {
    question: "Can the magazine cover be customised with our company branding?",
    answer:
      "Yes. The magazine cover can be designed around your event theme, company identity or campaign direction. You can share your logo, brand guidelines, campaign artwork and creative references with our team during the planning process.",
  },
  {
    question: "Which corporate events are suitable for a Magazine Photo Booth?",
    answer:
      "The experience is suitable for brand activations, product launches, exhibitions, trade shows, conferences, annual days, award nights, employee engagement events, networking evenings and corporate celebrations.",
  },
  {
    question: "How does the Magazine Photo Booth experience work?",
    answer:
      "Guests step inside the magazine frame and pose for their photograph. The camera captures the moment, which is presented in a personalised magazine-cover design. Guests can then access their digital photograph through the agreed delivery setup.",
  },
  {
    question: "Do guests receive printed magazine covers?",
    answer:
      "The experience can include a printed magazine-cover style photograph. Print format, quantity and digital delivery options are discussed and confirmed in your event proposal.",
  },
  {
    question: "Can guests download and share their photographs?",
    answer:
      "Digital photo delivery can be arranged through a QR-code-based access experience. Guests can scan the event QR code to access their photographs, subject to the delivery setup agreed for your event.",
  },
  {
    question: "Do you provide the Magazine Photo Booth outside Delhi NCR?",
    answer:
      "The Luxury Booths is based in Noida, Delhi NCR and serves events across India. Travel feasibility, logistics, availability and venue requirements are reviewed for each outstation enquiry.",
  },
  {
    question: "What information is required for a quotation?",
    answer:
      "Please share your event date, city, venue, event type, expected attendee count, operating hours, branding requirements and preferred output. These details help our team understand your brief and prepare a suitable proposal.",
  },
]

const useCases = [
  {
    icon: Megaphone,
    title: "Brand activations",
    copy:
      "Turn campaign participation into a personalised magazine-cover moment. Guests become part of your brand story through an interactive editorial-style photograph.",
  },
  {
    icon: Sparkles,
    title: "Product launches",
    copy:
      "Create a launch-specific magazine cover around your new product, collection or campaign identity, giving guests a memorable branded photograph.",
  },
  {
    icon: Users,
    title: "Conferences & networking",
    copy:
      "Give attendees a distinctive interaction at conferences, exhibitions and networking events, with a personalised magazine-style photo to remember the occasion.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Annual days & award nights",
    copy:
      "Put employees, leadership teams and invited guests on the cover at annual celebrations, recognition events and corporate award nights.",
  },
  {
    icon: Camera,
    title: "Exhibitions & trade shows",
    copy:
      "Create an engaging attraction at your exhibition stand, encouraging visitors to participate and take away a branded magazine-cover photograph.",
  },
  {
    icon: ImageIcon,
    title: "Corporate celebrations",
    copy:
      "Add an editorial-style photo experience to company anniversaries, milestone celebrations, festive events and private corporate gatherings.",
  },
]

const coverStyles = [
  {
    number: "01",
    title: "Editorial & fashion",
    description:
      "A polished magazine-inspired look with an editorial direction, designed to give every guest their own cover-star moment.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769712833/simcorp_przalj.webp",
    alt: "Editorial magazine-cover design for a corporate photo booth",
  },
  {
    number: "02",
    title: "Corporate identity",
    description:
      "A cover direction that incorporates your company identity, approved brand assets and the visual language of your event.",
    image: "/magazine-photo-booth-corporate-events.webp",
    alt: "Corporate branded Magazine Photo Booth design",
  },
  {
    number: "03",
    title: "Launch campaign",
    description:
      "A campaign-led magazine cover concept for product launches, exhibitions and brand activations.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa-5.webp",
    alt: "Magazine-style photo booth activation for a corporate campaign",
  },
]

const corporatePhotos = [
  {
    src: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa.webp",
    alt: "Taazaa Tech corporate event photo booth experience by The Luxury Booths",
  },
  {
    src: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769160644/1-3.webp",
    alt: "Corporate photo booth event setup by The Luxury Booths",
  },
  {
    src: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa-5.webp",
    alt: "Guests at the Taazaa Tech corporate photo booth activation",
  },
  {
    src: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769160644/1-2.webp",
    alt: "Corporate event guest portrait from a TLB activation",
  },
]

const process = [
  [
    "Share your event brief",
    "Tell us about your event date, location, audience, timings and the purpose of the activation.",
  ],
  [
    "Plan the magazine experience",
    "Discuss the booth setup, magazine-cover direction and the type of guest interaction you want to create.",
  ],
  [
    "Customise the cover",
    "Share your company logo, brand guidelines, campaign artwork and creative references for the cover design.",
  ],
  [
    "Coordinate event delivery",
    "Confirm the event schedule, venue requirements, logistics and digital or print delivery arrangements with our team.",
  ],
]


const experiences = [
  {
    number: "01",
    title: "Step Into the Spotlight",
    description:
      "Enter the life-size magazine frame and get ready for your cover-star moment.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283128/magazine-carousel.webp",
    alt: "Guest posing in front of The Luxury Booths magazine display",
  },
  {
    number: "02",
    title: "The Magazine Display",
    description:
      "See your magazine-style cover presented as part of the illuminated display.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283127/magazine-carousel-2.webp",
    alt: "Illuminated magazine photo booth display at an event",
  },
  {
    number: "03",
    title: "Your Moment, Captured",
    description:
      "Our camera captures your pose, creating the photograph for your personalised cover.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283128/magazine-carousel-3.webp",
    alt: "Professional camera capturing a guest at the Magazine Photo Booth",
  },
  {
    number: "03",
    title: "Your Magazine Cover",
    description:
      "Your photograph is transformed into a personalised magazine-cover design.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283129/magazine-carousel-4.webp",
    alt: "Finished personalised luxury magazine photo booth cover",
  },
  
  {
    number: "05",
    title: "Scan the QR Code",
    description:
      "Scan the event QR code to access your personalised photographs.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283126/magazine-carousel-5.webp",
    alt: "Guest scanning the QR code at The Luxury Booths Magazine Photo Booth",
  },
  {
    number: "06",
    title: "Download & Share",
    description:
      "View your digital cover, save it to your device and share your moment.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283126/magazine-carousel-6.webp",
    alt: "Digital personalised magazine cover displayed on a smartphone",
  },
  {
    number: "07",
    title: "Take Home a Keepsake",
    description:
      "Complete the experience with a personalised printed magazine cover.",
    image:
      "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283127/magazine-carousel-7.webp",
    alt: "Personalised magazine photo booth cover being printed",
  },
]


function ExperienceCard({
  item,
  index,
}: {
  item: (typeof experiences)[number]
  index: number
}) {
  const shouldLoadImmediately = index < 2

  return (
    <article className="group min-w-0">
      <figure>
        <div className="relative aspect-4/5 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-[0_15px_45px_rgba(0,0,0,0.25)]">
          <Image
            src={item.image}
            alt={item.alt}
            fill
            priority={shouldLoadImmediately}
            loading={shouldLoadImmediately ? "eager" : "lazy"}
            sizes="(max-width: 639px) 82vw, (max-width: 1023px) 45vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Image gradient */}
          <div className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-black/10" />

          {/* Step number */}
          <div className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full border border-white/30 bg-black/55 text-xs font-medium tracking-wider text-white shadow-lg backdrop-blur-md">
            {item.number}
          </div>

          {/* Bottom image label */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <span className="inline-block rounded-full border border-[#D4AF37]/50 bg-black/55 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#E5C46D] backdrop-blur-md">
              Magazine Experience
            </span>
          </div>
        </div>

        {/* Card content */}
        <figcaption className="px-1 pt-5">
          <div className="mb-3 h-px w-9 bg-[#D4AF37]/80 transition-all duration-500 group-hover:w-16" />

          <h3 className="text-base font-medium leading-snug text-white transition-colors duration-300 group-hover:text-[#E5C46D] sm:text-lg">
            {item.title}
          </h3>

          <p className="mt-2 text-xs leading-6 text-neutral-400 sm:text-sm">
            {item.description}
          </p>
        </figcaption>
      </figure>
    </article>
  )
}


function CorporateStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Magazine Photo Booth for Corporate Events | The Luxury Booths",
        description:
          "A branded Magazine Photo Booth experience for corporate events, brand activations, product launches, exhibitions and conferences.",
        isPartOf: {
          "@id": "https://theluxurybooths.com/#website",
        },
        about: {
          "@id": `${PAGE_URL}#service`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Magazine Photo Booth for Corporate Events",
        serviceType: [
          "Corporate Magazine Photo Booth",
          "Branded magazine-cover photo experience",
          "Corporate brand activation photo experience",
          "Magazine Photo Booth for product launches",
        ],
        description:
          "An interactive magazine-cover photo booth experience for corporate events, brand activations, product launches, exhibitions and conferences.",
        provider: {
          "@type": "Organization",
          name: "The Luxury Booths",
          url: "https://theluxurybooths.com",
        },
        areaServed: [
          {
            "@type": "AdministrativeArea",
            name: "Delhi NCR, India",
          },
          {
            "@type": "Country",
            name: "India",
          },
        ],
        url: PAGE_URL,
        image:
          "https://theluxurybooths.com/magazine-photo-booth-corporate-events.webp",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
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
            name: "Magazine Photo Booth",
            item: "https://theluxurybooths.com/magazine-photo-booth",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "For Corporate Events",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  )
}

export default function MagazineCorporateEvents() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    eventType: "Brand activation",
    eventDate: "",
    city: "",
    attendees: "",
    details: "",
  })

  const [showFaq, setShowFaq] = useState<number | null>(0)

  const firstRow = experiences.slice(0, 4)
  const secondRow = experiences.slice(4, 7)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const message = [
      "Hello The Luxury Booths, I would like to enquire about a Magazine Photo Booth for a corporate event.",
      `Name: ${formState.name}`,
      `Company: ${formState.company || "Not provided"}`,
      `Email: ${formState.email || "Not provided"}`,
      `Phone: ${formState.phone}`,
      `Event type: ${formState.eventType}`,
      `Event date: ${formState.eventDate || "To be confirmed"}`,
      `City: ${formState.city}`,
      `Expected attendees: ${formState.attendees || "Not provided"}`,
      `Brief: ${formState.details || "Not provided"}`,
    ].join("\n")

    window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer")
  }

  return (
    <main className="overflow-hidden bg-black text-white">
      <CorporateStructuredData />

      {/* Header */}
      <div className="fixed left-0 right-0 top-0 z-40 border-b border-white/5 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/magazine-photo-booth"
            className="flex items-center gap-2 text-white/70 transition hover:text-white"
          >
            <ArrowLeft size={18} />
            <span className="hidden text-sm sm:block">Back</span>
          </Link>

          <h1 className="text-center text-xs uppercase tracking-[0.2em] text-[#D4AF37] sm:text-lg sm:tracking-[0.3em]">
            Magazine Photo Booth for Corporate Events
          </h1>

          <div className="w-15" />
        </div>
      </div>

      {/* Hero */}
      <section className="relative isolate px-5 pb-24 pt-32 sm:px-8 sm:pb-32 lg:pt-40">
        <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_.98fr]">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[.32em] text-[#D4AF37]">
              Magazine Photo Booth · Corporate Events · India
            </p>

            <h2 className="mt-7 max-w-3xl text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Your guests.
              <span className="text-[#D4AF37]"> The cover stars.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Bring your brand into the spotlight with a walk-in Magazine
              Photo Booth. Guests step into a life-size magazine frame and
              become the cover star of their own personalised photograph —
              created around your event, campaign or company identity.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#F1D477]"
              >
                Plan your magazine experience <ArrowRight size={16} />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-sm text-white transition hover:border-[#D4AF37]/70 hover:text-[#D4AF37]"
              >
                Explore the experience
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-lg font-medium text-white">Branded</p>
                <p className="mt-1 text-xs text-white/45">
                  Custom cover design
                </p>
              </div>

              <div>
                <p className="text-lg font-medium text-white">Interactive</p>
                <p className="mt-1 text-xs text-white/45">
                  Guest participation
                </p>
              </div>

              <div>
                <p className="text-lg font-medium text-white">Personalised</p>
                <p className="mt-1 text-xs text-white/45">
                  Cover-star moment
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-5 rounded-4xl bg-[#D4AF37]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-4xl border border-white/10">
              <Image
                src="/magazine-photo-booth-corporate-events.webp"
                alt="Magazine-style branded photo booth experience for corporate events by The Luxury Booths"
                width={1200}
                height={1400}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-4/5 w-full object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/85 to-transparent p-7 pt-24">
                <p className="text-xs uppercase tracking-[.28em] text-[#E4C46A]">
                  The Magazine Photo Booth
                </p>
                <p className="mt-2 text-2xl font-light">
                  A photo moment with your brand in the frame.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="border-y border-white/10 bg-white/2.5 px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[.75fr_1.25fr] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              More than a photo opportunity
            </p>

            <h2 className="mt-4 text-3xl font-light sm:text-4xl">
              A guest experience. A brand touchpoint.
            </h2>
          </div>

          <p className="max-w-3xl text-sm leading-7 text-white/60 sm:text-base">
            The Magazine Photo Booth creates an interactive moment around a
            larger-than-life magazine frame. Guests step inside, pose for
            their photograph and receive a magazine-inspired visual aligned
            with your event theme or brand identity. From the cover artwork to
            the guest takeaway, the experience is planned around your
            corporate event brief.
          </p>
        </div>
      </section>

      {/* Corporate use cases */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Where it fits
            </p>

            <h2 className="mt-5 text-3xl font-light sm:text-5xl">
              One magazine experience.
              <span className="text-[#D4AF37]"> Different occasions.</span>
            </h2>

            <p className="mt-5 leading-7 text-white/55">
              An editorial-style photo experience for corporate events that
              want to bring guests into the brand story.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item, index) => {
              const Icon = item.icon

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.035] p-7 transition hover:-translate-y-1 hover:border-[#D4AF37]/45"
                >
                  <div className="flex size-12 items-center justify-center rounded-full border border-[#D4AF37]/30 text-[#D4AF37]">
                    <Icon size={21} />
                  </div>

                  <p className="mt-7 text-xs text-white/35">
                    0{index + 1}
                  </p>

                  <h3 className="mt-2 text-xl font-medium">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {item.copy}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </section>


      {/* Magazine Experience Walkthrough */}
      <section
        id="experience"
        className="relative overflow-hidden bg-[#090909] px-5 py-24 sm:px-8 lg:py-32"
      >
        {/* Background accents */}
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#D4AF37]/6 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#D4AF37]/4 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section heading */}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-[#D4AF37]">
                The guest journey
              </p>

              <h2 className="mt-5 text-3xl font-light leading-tight sm:text-5xl lg:text-6xl">
                Seven moments.
                <span className="block text-[#D4AF37]">
                  One unforgettable experience.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-white/50">
              From stepping into the spotlight to taking home a personalised
              magazine cover, discover the experience from beginning to end.
            </p>
          </div>

          {/* Decorative divider */}
          <div className="mt-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] tracking-[0.3em] text-[#D4AF37]/70">
              THE MAGAZINE EXPERIENCE
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Mobile and tablet carousel */}
          <div className="mt-10 lg:hidden">
            <div
              className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[9vw] pb-8 sm:-mx-8 sm:gap-6 sm:px-[12vw]"
              style={{
                scrollbarWidth: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {experiences.map((item, index) => (
                <div
                  key={item.number}
                  className="w-[82vw] max-w-92.5 flex-none snap-center sm:w-[65vw] sm:max-w-102.5"
                >
                  <ExperienceCard item={item} index={index} />
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center justify-center gap-3 text-[10px] tracking-[0.22em] text-neutral-500">
              <span className="h-px w-8 bg-[#D4AF37]/50" />
              SWIPE TO EXPLORE
              <span className="h-px w-8 bg-[#D4AF37]/50" />
            </div>
          </div>

          {/* Desktop layout */}
          <div className="mt-12 hidden lg:block">

            {/* First row: Four cards */}
            <div className="grid grid-cols-4 items-start gap-6 xl:gap-8">
              {experiences.slice(0, 4).map((item, index) => (
                <ExperienceCard
                  key={item.number}
                  item={item}
                  index={index}
                />
              ))}
            </div>

            {/* Second row: Three centred cards */}
            <div className="mx-auto mt-14 grid max-w-[76%] grid-cols-3 items-start gap-7 xl:gap-9">
              {experiences.slice(4, 7).map((item, index) => (
                <ExperienceCard
                  key={item.number}
                  item={item}
                  index={index + 4}
                />
              ))}
            </div>
          </div>

          {/* Bottom statement */}
          <div className="mt-16 border-t border-white/10 pt-8 text-center">
            <p className="text-sm font-light tracking-wide text-white/55 sm:text-base">
              A personalised cover.
              <span className="text-[#D4AF37]"> A moment worth keeping.</span>
            </p>
          </div>

        </div>
      </section>


      {/* Cover customisation */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Make it yours
            </p>

            <h2 className="mt-5 text-3xl font-light sm:text-5xl">
              One experience.
              <span className="text-[#D4AF37]"> Different covers.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/55 sm:text-base">
              The magazine-cover design can be planned around your corporate
              identity, campaign theme and creative direction.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {coverStyles.map((cover) => (
              <article
                key={cover.number}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/2.5"
              >
                <div className="relative overflow-hidden">
                  <Image  
                    src={cover.image}
                    alt={cover.alt}
                    width={800}
                    height={1000}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="aspect-4/5 w-full object-cover transition duration-700 hover:scale-105"
                    loading="lazy"
                  />

                  <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-black/65 px-3 py-1.5 text-[10px] tracking-[.18em] text-white/80 backdrop-blur-md">
                    {cover.number} / COVER DIRECTION
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-medium">{cover.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/55">
                    {cover.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand customisation */}
      <section className="bg-[#0b0b0b] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Brand customisation
            </p>

            <h2 className="mt-5 text-3xl font-light leading-tight sm:text-5xl">
              Put your brand into
              <span className="text-[#D4AF37]"> the cover.</span>
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/60 sm:text-base">
              The creative treatment is part of the event brief. Share your
              logo, approved brand assets, campaign artwork and event theme
              with our team. The magazine-cover direction can then be planned
              around your company's visual identity and the experience you
              want guests to remember.
            </p>

            <a
              href={makeWhatsAppUrl(
                "Hello The Luxury Booths, I would like to discuss Magazine Photo Booth customisation for a corporate event."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#D4AF37]/60 px-6 py-3 text-sm text-[#E3C36D] transition hover:bg-[#D4AF37] hover:text-black"
            >
              Discuss brand customisation <ArrowRight size={16} />
            </a>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-7">
                <ImageIcon className="text-[#D4AF37]" size={24} />

                <h3 className="mt-4 font-medium">Event-led artwork</h3>

                <p className="mt-2 text-xs leading-6 text-white/50">
                  Creative aligned with the campaign, event theme and visual
                  identity.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 sm:p-7">
                <Printer className="text-[#D4AF37]" size={24} />

                <h3 className="mt-4 font-medium">Branded takeaways</h3>

                <p className="mt-2 text-xs leading-6 text-white/50">
                  Discuss logo placement and personalised magazine-cover
                  print layouts.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="relative col-span-2 overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769712833/simcorp_przalj.webp"
                alt="Custom corporate Magazine Photo Booth creative by The Luxury Booths"
                width={1200}
                height={950}
                sizes="(max-width: 768px) 100vw, 60vw"
                className="aspect-10/8 w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Corporate portfolio */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Real event moments
            </p>

            <h2 className="mt-5 text-3xl font-light sm:text-5xl">
              Corporate event experiences by TLB.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/55">
              A look at corporate event moments represented in The Luxury
              Booths' existing event portfolio.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {corporatePhotos.map((photo) => (
              <div
                key={photo.src}
                className="overflow-hidden rounded-xl border border-white/10"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={700}
                  height={850}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="aspect-4/5 w-full object-cover transition duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 p-6">
              <p className="text-xs uppercase tracking-[.25em] text-[#D4AF37]">
                Corporate event · Gurugram
              </p>

              <h3 className="mt-3 text-xl">Silver by IJYA</h3>

              <p className="mt-2 text-sm leading-6 text-white/55">
                Listed in TLB's event records as a corporate event in
                Gurugram. Contact TLB for details about the experience and
                event requirements.
              </p>
            </article>

            <article className="rounded-2xl border border-white/10 p-6">
              <p className="text-xs uppercase tracking-[.25em] text-[#D4AF37]">
                Corporate event · Noida
              </p>

              <h3 className="mt-3 text-xl">Taazaa Tech Pvt. Ltd.</h3>

              <p className="mt-2 text-sm leading-6 text-white/55">
                Listed in TLB's event records as a corporate event in Noida,
                with event photographs available in the portfolio.
              </p>
            </article>
          </div>

          <Link
            href="/magazine-photo-booth/images"
            className="mt-8 inline-flex items-center gap-2 text-sm text-[#D4AF37] transition hover:text-white"
          >
            View the Magazine Photo Booth gallery <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[#0b0b0b] px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              From brief to event day
            </p>

            <h2 className="mt-5 text-3xl font-light sm:text-5xl">
              A clear process for your team.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, description], index) => (
              <div
                key={title}
                className="border-t border-[#D4AF37]/45 pt-5"
              >
                <span className="text-sm text-[#D4AF37]">
                  0{index + 1}
                </span>

                <h3 className="mt-5 text-xl">{title}</h3>

                <p className="mt-3 text-sm leading-7 text-white/55">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery details */}
      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div className="flex items-start gap-4">
            <Camera className="mt-1 shrink-0 text-[#D4AF37]" size={22} />

            <div>
              <h3 className="text-base font-medium">
                An editorial-style photo
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                A personalised magazine-cover look that puts every guest in
                the spotlight.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Download className="mt-1 shrink-0 text-[#D4AF37]" size={22} />

            <div>
              <h3 className="text-base font-medium">Digital access via QR</h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Guests can scan to access and share their photograph, subject
                to the delivery setup agreed for the event.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Printer className="mt-1 shrink-0 text-[#D4AF37]" size={22} />

            <div>
              <h3 className="text-base font-medium">A print to take away</h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                Physical magazine-cover keepsakes can be included according
                to the confirmed event package.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="border-y border-white/10 bg-white/2.5 px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Where we serve
            </p>

            <h2 className="mt-4 text-3xl font-light sm:text-4xl">
              Delhi NCR.
              <span className="text-[#D4AF37]"> Pan India.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/55">
              Based in Noida, Delhi NCR, The Luxury Booths considers
              Magazine Photo Booth events across India. Availability, travel,
              logistics and venue requirements are reviewed for each enquiry.
            </p>
          </div>

          <a
            href={makeWhatsAppUrl(
              "Hello The Luxury Booths, I would like to check availability for a Magazine Photo Booth at my corporate event."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 px-6 py-3.5 text-sm text-[#E3C36D] transition hover:bg-[#D4AF37] hover:text-black"
          >
            Check availability <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="bg-[#0b0b0b] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs uppercase tracking-[.3em] text-[#D4AF37]">
            Good to know
          </p>

          <h2 className="mt-5 text-center text-3xl font-light sm:text-5xl">
            Magazine Photo Booth FAQs.
          </h2>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="py-5">
                <button
                  type="button"
                  aria-expanded={showFaq === index}
                  onClick={() =>
                    setShowFaq(showFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <span className="text-sm font-medium sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#D4AF37] transition ${showFaq === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {showFaq === index && (
                  <p className="max-w-3xl pt-4 text-sm leading-7 text-white/55">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section
        id="enquiry"
        className="relative px-5 py-24 sm:px-8 lg:py-32"
      >
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-[#D4AF37]/[0.07] to-transparent" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
              Start a conversation
            </p>

            <h2 className="mt-5 text-4xl font-light sm:text-6xl">
              Let's plan your
              <span className="text-[#D4AF37]"> magazine experience.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-white/55 sm:text-base">
              Share a few details about your corporate event. Your
              information will be placed into a WhatsApp message so our team
              can understand your brief and discuss the Magazine Photo Booth
              experience.
            </p>

            <div className="mt-8 space-y-3 text-sm text-white/60">
              <p>
                <span className="text-[#D4AF37]">Phone:</span>{" "}
                <a href={`tel:${PHONE}`} className="transition hover:text-white">
                  +91 92660 37002
                </a>
              </p>

              <p>
                <span className="text-[#D4AF37]">Email:</span>{" "}
                <a
                  href={`mailto:${EMAIL}`}
                  className="transition hover:text-white"
                >
                  {EMAIL}
                </a>
              </p>

              <p>
                <span className="text-[#D4AF37]">Base:</span> Noida, Delhi NCR
                · Events across India
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/10 bg-white/4 p-6 sm:p-9"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-xs text-white/60">
                Your name *
                <input
                  required
                  minLength={2}
                  autoComplete="name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                Company
                <input
                  autoComplete="organization"
                  value={formState.company}
                  onChange={(e) =>
                    setFormState({ ...formState, company: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                Phone / WhatsApp *
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                Email
                <input
                  type="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                Event type
                <select
                  value={formState.eventType}
                  onChange={(e) =>
                    setFormState({ ...formState, eventType: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                >
                  {[
                    "Brand activation",
                    "Product launch",
                    "Exhibition / trade show",
                    "Conference",
                    "Annual day / award night",
                    "Corporate celebration",
                    "Other",
                  ].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>

              <label className="text-xs text-white/60">
                Event date
                <input
                  type="date"
                  value={formState.eventDate}
                  onChange={(e) =>
                    setFormState({ ...formState, eventDate: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                City *
                <input
                  required
                  value={formState.city}
                  onChange={(e) =>
                    setFormState({ ...formState, city: e.target.value })
                  }
                  placeholder="e.g. Gurugram"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60">
                Expected attendees
                <input
                  inputMode="numeric"
                  value={formState.attendees}
                  onChange={(e) =>
                    setFormState({ ...formState, attendees: e.target.value })
                  }
                  placeholder="Approximate number"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>

              <label className="text-xs text-white/60 sm:col-span-2">
                Tell us about the event
                <textarea
                  rows={4}
                  value={formState.details}
                  onChange={(e) =>
                    setFormState({ ...formState, details: e.target.value })
                  }
                  placeholder="Venue, event timings, branding requirements or creative preferences..."
                  className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#D4AF37] px-6 py-4 text-sm font-semibold text-black transition hover:bg-[#F1D477]"
            >
              Continue on WhatsApp <ArrowRight size={16} />
            </button>

            <p className="mt-3 text-center text-[11px] leading-5 text-white/35">
              Submitting opens WhatsApp with your event brief. No booking is
              made until TLB confirms it.
            </p>
          </form>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-white/10 px-5 py-16 text-center sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs uppercase tracking-[.3em] text-[#D4AF37]">
            The Luxury Booths
          </p>

          <h2 className="mt-5 text-3xl font-light sm:text-5xl">
            Make the event memorable.
            <span className="text-[#D4AF37]"> Make the cover yours.</span>
          </h2>

          <a
            href={makeWhatsAppUrl(
              "Hello The Luxury Booths, I would like to discuss a Magazine Photo Booth experience for a corporate event."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#F1D477]"
          >
            Talk to our team <ArrowRight size={16} />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact-section"
        className="border-t border-white/10 bg-gray-900 px-4 py-8 sm:px-6 sm:py-12"
        role="contentinfo"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="mb-4 text-xl font-bold text-[#D4AF37] sm:text-2xl">
                The Luxury Booths
              </h3>

              <p className="mb-5 text-sm leading-6 text-gray-400">
                The Luxury Booths is a luxury photo booth experience brand
                for premium weddings, corporate events and VIP celebrations.
              </p>

              <div className="flex items-center gap-3">
                {[
                  {
                    name: "Facebook",
                    url: "https://www.facebook.com/profile.php?id=61570489859940",
                    icon: Facebook,
                  },
                  {
                    name: "Instagram",
                    url: "https://www.instagram.com/theluxurybooths",
                    icon: Instagram,
                  },
                  {
                    name: "X",
                    url: "https://twitter.com",
                    icon: X,
                  },
                  {
                    name: "LinkedIn",
                    url: "https://www.linkedin.com/in/theluxurybooths",
                    icon: Linkedin,
                  },
                ].map(({ name, url, icon: Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit The Luxury Booths on ${name}`}
                    className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/55 transition hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold">Services</h4>

              <ul className="space-y-2.5 text-sm text-gray-400">
                {[
                  ["Magazine Photo Booth", "/magazine-photo-booth"],
                  ["Mirror Selfie Booth", "/mirror-selfie-booth"],
                  ["Vintage Photo Booth", "/vintage-photo-booth"],
                  ["Mirror Photo Booth", "/mirror-photo-booth"],
                  ["Strip Photo Booth", "/strip-photo-booth"],
                  ["Butterfly Drone", "/butterfly-drone"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold">Company</h4>

              <ul className="space-y-2.5 text-sm text-gray-400">
                {[
                  ["Home", "/#hero-section"],
                  ["Products", "/products"],
                  ["About Us", "/about"],
                  ["Reviews", "/#testimonials-section"],
                  ["Blog", "/blog"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="transition hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold">Contact</h4>

              <div className="space-y-3 text-sm text-gray-400">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-start gap-2 transition hover:text-white"
                >
                  <Camera size={15} className="mt-0.5 shrink-0" />
                  +91 92660 37002
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-start gap-2 transition hover:text-white"
                >
                  <Mail size={15} className="mt-0.5 shrink-0" />
                  {EMAIL}
                </a>

                <a
                  href="https://maps.app.goo.gl/3XDsYrDYf6ModdjA8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 transition hover:text-white"
                >
                  <MapPin size={15} className="mt-0.5 shrink-0" />
                  Sector 73, Noida, Basi Bahuddin Nagar, Uttar Pradesh 201301
                </a>
              </div>
            </div>
          </div>

          <FooterClientTwo />
        </div>
      </footer>

      <WhatsAppCTA />
    </main>
  )
}
