
import Image from "next/image"
import { SectionWrapper } from "@/components/section-wrapper"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ParallaxSection } from "@/components/parallax-section"
import WhatsAppButton from "./whatsapp-button-thailand"

const experiences = [   
    {
        number: "01",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283126/magazine-carousel.webp",
        alt: "Illuminated luxury magazine photo booth display at an event",
        title: "The Magazine Display",
        description: "An illuminated magazine-style display at your celebration.",
    },  
    {   
        number: "02",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283126/magazine-carousel-2.webp",
        alt: "Guest posing in front of The Luxury Booths magazine display",
        title: "Take the Spotlight",
        description: "Step in front of the display and pose for your moment.",
    },
    {
        number: "03",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283127/magazine-carousel-3.webp",
        alt: "Professional camera capturing a guest at the Magazine Photo Booth",
        title: "Your Moment, Captured",
        description: "A photograph captured for your personalised cover.",
    },
    {
        number: "04",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283127/magazine-carousel-4.webp",
        alt: "Finished personalised luxury magazine photo booth cover",
        title: "Your Magazine Cover",
        description: "A personalised magazine cover to remember the occasion.",
        
    },
    {
        number: "05",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283128/magazine-carousel-5.webp",
        alt: "Guest scanning the QR code at The Luxury Booths Magazine Photo Booth",
        title: "Scan the QR Code",
        description: "Scan the QR code to access your captured photographs.",
    },
    {
        number: "06",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283128/magazine-carousel-6.webp",
        alt: "Digital personalised magazine cover displayed on a smartphone",
        title: "Access Your Digital Cover",
        description: "View, save and share your personalised magazine cover.",
    },
    {
        number: "07",
        image: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_fill,ar_4:5,g_auto,w_828/v1796283129/magazine-carousel-7.webp",
        alt: "Personalised magazine photo booth cover being printed",
        title: "Take Home a Keepsake",
        description: "Receive your personalised printed magazine cover.",
    },
]

// --------------------------------------------------
// EXPERIENCE CARD
// --------------------------------------------------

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
                <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-neutral-900">
                    <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        priority={shouldLoadImmediately}
                        loading={shouldLoadImmediately ? "eager" : "lazy"}
                        sizes="(max-width: 639px) 86vw, (max-width: 1023px) 45vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/65 text-xs font-medium text-white backdrop-blur-md">
                        {item.number}
                    </span>
                </div>

                <figcaption className="px-1 pt-4 text-center sm:pt-5">
                    <h3 className="font-display text-base font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-amber-200 sm:text-lg">
                        {item.title}
                    </h3>

                    <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-neutral-400 sm:text-sm">
                        {item.description}
                    </p>
                </figcaption>
            </figure>
        </article>
    )
}

// --------------------------------------------------
// MAIN SECTION
// --------------------------------------------------

export default function MiddleOneSection() {
    const firstRow = experiences.slice(0, 4)
    const secondRow = experiences.slice(4, 7)

    return (
        <>
            <WhatsAppButton />

            <ParallaxSection speed={0.2}>
                <SectionWrapper
                    id="how-it-works-section"
                    ariaLabel="How The Luxury Booths Magazine Photo Booth works"
                    className="px-4 py-12 sm:px-6 sm:py-16 lg:py-14"
                >
                    <div className="mx-auto max-w-7xl">

                        {/* Heading */}
                        <ScrollReveal direction="up">
                            <div className="mb-9 text-center sm:mb-12" id="experience">
                                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-amber-300 sm:text-xs">
                                    The Experience
                                </p>

                                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                                    How It Works
                                </h2>

                                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
                                    From the first pose to your personalised magazine cover, discover the experience.
                                </p>
                            </div>
                        </ScrollReveal>

                        {/* MOBILE AND TABLET CAROUSEL */}
                        <div className="lg:hidden">
                            <div
                                className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] pb-6 sm:-mx-6 sm:gap-5 sm:px-[8vw]"
                                style={{
                                    scrollbarWidth: "none",
                                    WebkitOverflowScrolling: "touch",
                                }}
                            >
                                {experiences.map((item, index) => (
                                    <div
                                        key={item.number}
                                        className="w-[86vw] max-w-97.5 flex-none snap-center sm:w-[70vw] sm:max-w-105"
                                    >
                                        <ExperienceCard
                                            item={item}
                                            index={index}
                                        />
                                    </div>
                                ))}
                            </div>

                            <p className="mt-1 text-center text-[11px] tracking-wider text-neutral-500">
                                SWIPE TO EXPLORE
                            </p>
                        </div>

                        {/* DESKTOP LAYOUT */}
                        <div className="hidden lg:block">

                            {/* First Row: Four Images */}
                            <div className="grid grid-cols-4 items-start gap-5 xl:gap-7">
                                {firstRow.map((item, index) => (
                                    <ExperienceCard
                                        key={item.number}
                                        item={item}
                                        index={index}
                                    />
                                ))}
                            </div>

                            {/* Second Row: Three Centred Images */}
                            <div className="mx-auto mt-9 grid max-w-[75%] grid-cols-3 items-start gap-5 xl:gap-7">
                                {secondRow.map((item, index) => (
                                    <ExperienceCard
                                        key={item.number}
                                        item={item}
                                        index={index + 4}
                                    />
                                ))}
                            </div>

                        </div>

                        {/* Closing Statement */}
                        <ScrollReveal direction="up">
                            <p className="mt-10 text-center font-display text-lg italic text-amber-200/90 sm:mt-14 sm:text-xl lg:text-2xl">
                                Not just a photograph. Your moment on the cover.
                            </p>
                        </ScrollReveal>

                    </div>
                </SectionWrapper>
            </ParallaxSection>
        </>
    )
}
