"use client"
import Image from "next/image"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { SectionWrapper } from "@/components/section-wrapper"
import { ScrollReveal } from "@/components/scroll-reveal"
import { VenueRequirements } from "@/components/venue-requirements"
import { Button3D } from "@/components/3d-button"
import Link from "next/link"

const MiddleTwoSection = () => {
    const faqs = [
        {
            question: "How many times can guests use the luxury magazine photo booth at my event?",
            answer: "Guests can enjoy unlimited sessions in our booth, so everyone can appear on as many celebrity-style magazine covers as they like."
        },
        {
            question: "How fast are the instant magazine cover prints?",
            answer: "Our luxury magazine photo booth delivers high-quality printed covers in just 30 seconds after each photo is taken."
        },
        {
            question: "Can we customize the magazine layouts for our event?",
            answer: "Yes! Choose from a range of luxury magazine templates or fully customize the cover to match your event’s theme and branding."
        },
        {
            question: "Is professional photography included with the magazine photo booth?",
            answer: "Yes, expert photographers ensure every cover shot is perfectly captured, giving your guests a true celebrity-style experience."
        },
        {
            question: "Is the magazine photo booth suitable for corporate or brand events?",
            answer: "Absolutely! Our booth enhances corporate events, product launches, and activations by creating engaging, shareable magazine-style photos."
        },
    ];


    const images = [
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769261764/reyansh-birthday-party-4.webp",
            alt: "Magazine photo booth at a premium birthday party in Delhi NCR",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa.webp",
            alt: "Vogue-style magazine photo booth branding at a corporate event in Noida",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769160644/1-3.webp",
            alt: "Magazine photo booth setup for a wedding couple in Gurugram",
            aspect: "original",
        },
       {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa-2.webp",
            alt: "Corporate magazine photo booth for a brand activation in Delhi NCR",
            aspect: "original",
        }, 
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769340103/paras-and-anushree-3.webp",
            alt: "Magazine photo booth at a cocktail event in Delhi NCR",
            aspect: "original",
        },   
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769261764/reyansh-birthday-party-3.webp",
            alt: "Magazine photo booth experience at a children's birthday celebration",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769604826/jai-ans-shreya_rnea5o.webp",
            alt: "Luxury wedding magazine photo booth with Vogue-style cover in Delhi",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769348075/vikas-ans-sweta-3.webp",
            alt: "Elegant magazine photo booth at a destination-style wedding",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769257579/taazaa-6.webp",
            alt: "Magazine photo booth experience at a corporate event",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1781262040/For-Weddings-2.webp",
            alt: "Magazine photo booth experience for a luxury wedding",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1781262040/For-Weddings.webp",
            alt: "Luxury wedding magazine photo booth photography experience",
            aspect: "original",
        },
        {
            url: "https://res.cloudinary.com/dpnykjono/image/upload/f_auto,q_auto:good,c_limit,w_1000/v1769160644/1-2.webp",
            alt: "Luxury wedding magazine photo booth photography experience",
            aspect: "original",
        },
    ]


    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer,
            },
        })),
    }


    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqSchema),
                }}
            />

            {/* What We Need From Your Venue  */}
            <ScrollReveal direction="up" delay={0.2}>
                <SectionWrapper
                    id="venue-requirements-section"
                    ariaLabel="Frequently asked questions and logistics information"
                    className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-b from-black to-gray-900"
                >
                    <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
                        <VenueRequirements />
                    </div>
                </SectionWrapper>
            </ScrollReveal>

            {/* MPB Business Section  */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-linear-to-b from-transparent via-gold/10 to-transparent">

                <div className="max-w-6xl mx-auto">

                    <div className="glass-enhanced border border-gold/20 rounded-2xl p-8 sm:p-12 relative overflow-hidden">

                        <div className="absolute inset-0 bg-linear-to-r from-gold/10 via-transparent to-gold/10 opacity-40 pointer-events-none" />

                        <div className="relative z-10">

                            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-6 text-center">

                                Offer Magazine Photo Booth Under Your Own Brand

                            </h2>


                            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-8">

                                Expand your event business with a premium magazine cover style photo booth designed for luxury weddings,
                                corporate events and brand activations. The magazine booth creates high visual impact, encourages social sharing,
                                and positions your brand as a premium service provider in the event industry.

                            </p>


                            <div className="grid md:grid-cols-3 gap-6 mb-10">

                                <div className="glass p-6 rounded-xl border border-white/10">

                                    <h3 className="text-lg font-semibold mb-2 text-gold">

                                        Premium Brand Positioning

                                    </h3>

                                    <p className="text-gray-400 text-sm leading-relaxed">

                                        Deliver a luxury photo experience that elevates your service offering beyond standard photo booths.

                                    </p>

                                </div>



                                <div className="glass p-6 rounded-xl border border-white/10">

                                    <h3 className="text-lg font-semibold mb-2 text-gold">

                                        High Demand Experience

                                    </h3>

                                    <p className="text-gray-400 text-sm leading-relaxed">

                                        Magazine cover style photography is trending in weddings, corporate events and premium celebrations.

                                    </p>

                                </div>



                                <div className="glass p-6 rounded-xl border border-white/10">

                                    <h3 className="text-lg font-semibold mb-2 text-gold">

                                        Business Growth Opportunity

                                    </h3>

                                    <p className="text-gray-400 text-sm leading-relaxed">

                                        Add a premium revenue stream to your photography, event planning or brand activation services.

                                    </p>

                                </div>

                            </div>



                            <div className="text-center">

                                <Link

                                    href="/magazine-photo-booth/for-sale"

                                    className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-linear-to-r from-gold to-yellow-300 text-black font-semibold hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"

                                >

                                    Explore Business Opportunity

                                </Link>

                            </div>


                        </div>

                    </div>

                </div>

            </section>

            {/* Various Keywords */}
            <section className="py-14 sm:py-20 px-4 sm:px-6 bg-linear-to-b from-transparent via-gold/10 to-transparent">

                <div className="max-w-5xl mx-auto">

                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-6 text-center">

                        Magazine Photo Booth is Known by Many Names

                    </h2>

                    <p className="text-gray-300 text-center leading-relaxed mb-8">

                        The magazine photo booth is popularly known by different names depending on event style,
                        design inspiration, or industry terminology. While some call it a Vogue photo booth,
                        others refer to it as a magazine cover booth or editorial style photo booth.

                    </p>


                    <div className="flex flex-wrap justify-center gap-3">

                        {[
                            "Magazine Box",
                            "Magazine Cover Photo Booth",
                            "Selfie Cube Photo Booth",
                            "Fashion Magazine Booth",
                            "Magazine Frame Booth",
                            "Celebrity Photo Booth",
                            "Magazine Style Photo Booth",
                            "Cover Page Photo Booth",
                            "Walk-in Magazine Booth",
                            "Luxury Magazine Booth"
                        ].map((keyword) => (

                            <span
                                key={keyword}
                                className="px-4 py-2 rounded-full border border-white/10 text-gray-300 text-sm"
                            >

                                {keyword}

                            </span>

                        ))}

                    </div>

                </div>

            </section>

            {/* Event Gallery Section */}
            <ScrollReveal direction="up" delay={0.2}>
                <SectionWrapper
                    id="gallery-section"
                    ariaLabel="Magazine Photo Booth event photography gallery"
                    className="py-16 sm:py-20 px-4 sm:px-6"
                >
                    <div className="max-w-7xl mx-auto">

                        {/* Gallery Heading */}
                        <div className="text-center mb-10 sm:mb-14">
                            <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">
                                Our Experiences
                            </p>

                            <h2 className="font-display text-3xl sm:text-5xl font-bold text-gradient">
                                Magazine Photo Booth Images
                            </h2>

                            <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4">
                                Explore moments captured at luxury weddings,
                                corporate celebrations and unforgettable events.
                            </p>
                        </div>

                        {/* Pinterest Style Masonry Gallery */}
                        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 sm:gap-4">

                            {images.map((image, index) => (
                                <div
                                    key={image.url}
                                    className="break-inside-avoid mb-3 sm:mb-4"
                                >
                                    <a
                                        href="/magazine-photo-booth/images"
                                        aria-label={`View magazine photo booth image ${index + 1}`}
                                        className="group block overflow-hidden rounded-xl bg-neutral-900"
                                    >
                                        <div
                                            className={`w-full overflow-hidden rounded-xl ${image.aspect === "original"
                                                ? ""
                                                : image.aspect === "square"
                                                    ? "aspect-square"
                                                    : image.aspect === "portrait"
                                                        ? "aspect-4/5"
                                                        : "aspect-3/5"
                                                }`}
                                        >
                                            {image.aspect === "original" ? (
                                                <Image
                                                    src={image.url}
                                                    alt={image.alt}
                                                    width={1000}
                                                    height={1000}
                                                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                                                    loading="lazy"
                                                    className="w-full h-auto object-contain"
                                                />
                                            ) : (
                                                <div className="relative h-full w-full">
                                                    <Image
                                                        src={image.url}
                                                        alt={image.alt}
                                                        fill
                                                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                                                        loading="lazy"
                                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </a>
                                </div>
                            ))}

                        </div>

                        {/* View Full Gallery */}
                        <div className="text-center mt-10 sm:mt-14">
                            <a href="/magazine-photo-booth/images">
                                <Button3D
                                    variant="outline"
                                    className="border-purple-400 px-10 py-5 text-xl text-purple-400 hover:bg-purple-400 hover:text-black bg-transparent"
                                >
                                    View Full Gallery
                                </Button3D>
                            </a>
                        </div>

                    </div>
                </SectionWrapper>
            </ScrollReveal>

            {/* FAQ Section */}
            <ScrollReveal direction="up" delay={0.2}>
                <SectionWrapper
                    id="faq-section"
                    ariaLabel="Frequently Asked Questions"
                    className="py-16 sm:py-20 px-4 sm:px-6 bg-linear-to-b from-black via-amber-900/10 to-black"
                >
                    <div className="max-w-4xl mx-auto">
                        <h3 className="text-3xl sm:text-4xl font-serif font-bold text-amber-100 mb-12 text-center">
                            Frequently Asked Questions
                        </h3>

                        <Accordion type="single" collapsible className="space-y-4">
                            {faqs.map((faq, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <AccordionItem value={`faq-${index}`} className="glass-enhanced px-6 border-amber-700/50">
                                        <AccordionTrigger className="text-amber-100 hover:text-amber-300 font-semibold py-4">
                                            {faq.question}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-amber-200/80 pb-4">{faq.answer}</AccordionContent>
                                    </AccordionItem>
                                </motion.div>
                            ))}
                        </Accordion>
                    </div>
                </SectionWrapper>
            </ScrollReveal>
        </>
    )
}

export default MiddleTwoSection
