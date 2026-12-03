"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LegalModalProps {
  isOpen: boolean
  onClose: () => void
  type: "privacy" | "terms" | "cookies"
}

const LAST_UPDATED = "December 2026"
const CONTACT_EMAIL = "enquiry@theluxurybooths.com"
const CONTACT_PHONE = "+91 92660 37002"
const BUSINESS_ADDRESS = "Sector 73, Noida, Delhi NCR, India"

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h3 className="mb-3 text-lg font-semibold text-white sm:text-xl">
        {title}
      </h3>
      <div className="space-y-3 text-sm leading-7 text-gray-300">
        {children}
      </div>
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-gray-300">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

function ContactDetails() {
  return (
    <div className="rounded-xl border border-white/10 bg-white/3 p-4">
      <p className="font-semibold text-white">The Luxury Booths</p>
      <p>{BUSINESS_ADDRESS}</p>
      <p>
        Email:{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-purple-300 hover:text-purple-200"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
      <p>
        WhatsApp:{" "}
        <a
          href={`https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-300 hover:text-purple-200"
        >
          {CONTACT_PHONE}
        </a>
      </p>
    </div>
  )
}

export function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  if (!isOpen) return null

  const getContent = () => {
    switch (type) {
      case "privacy":
        return {
          title: "Privacy Policy",
          subtitle:
            "How The Luxury Booths handles information connected with enquiries, bookings, events and website visits.",
          content: (
            <>
              <Section title="1. Information We Handle">
                <p>
                  Depending on your enquiry, booking or use of our services,
                  information may include your name, contact details, event
                  date and location, service preferences, booking
                  communications, payment references, and photographs or
                  other content created during an event.
                </p>
                <p>
                  Information collected through the website may also include
                  technical and website interaction information associated
                  with the analytics tools described in our Cookie Policy.
                </p>
              </Section>

              <Section title="2. How Information Is Used">
                <BulletList
                  items={[
                    "Responding to enquiries and preparing or managing bookings.",
                    "Coordinating agreed event services and communicating with clients.",
                    "Providing agreed photographs, galleries or other package deliverables.",
                    "Processing or confirming payments and maintaining relevant business records.",
                    "Understanding website use and improving website performance.",
                    "Sending promotional communication when you have requested it or provided the appropriate permission.",
                  ]}
                />
              </Section>

              <Section title="3. Event Photographs and Gallery Access">
                <p>
                  Some event services involve taking photographs or creating
                  other event content. Contact details supplied to receive
                  gallery access may be used to provide that access and
                  related delivery information.
                </p>
                <p>
                  A request for or receipt of a gallery link does not by itself
                  give The Luxury Booths permission to use an identifiable
                  photograph in advertising or public promotional material.
                </p>
                <p>
                  Gallery availability and delivery depend on the package
                  and the terms confirmed for the booking.
                </p>
              </Section>

              <Section title="4. Sharing Information">
                <p>
                  Information may be shared as needed to respond to an
                  enquiry, fulfil a confirmed booking, process a payment,
                  operate the website, or meet a legal requirement. Third
                  party providers handle information under their own terms
                  and privacy practices.
                </p>
                <p>
                  We do not describe every provider or data flow here because
                  those details have not been verified against the master
                  business specification.
                </p>
              </Section>

              <Section title="5. Payments">
                <p>
                  Payments may be handled through external payment channels.
                  Information submitted to an external provider is subject
                  to that provider’s terms and privacy practices. The
                  Luxury Booths may retain relevant payment references and
                  confirmations for booking administration and business
                  records.
                </p>
              </Section>

              <Section title="6. Data Security and Retention">
                <p>
                  We take reasonable measures to protect information handled
                  by us. No method of electronic storage or transmission can
                  be guaranteed to be completely secure.
                </p>
                <p>
                  A specific retention period for customer details,
                  photographs or event galleries has not been confirmed.
                  Retention may depend on the purpose, booking and applicable
                  recordkeeping needs.
                </p>
              </Section>

              <Section title="7. Your Requests and Content Removal">
                <p>
                  You may request removal of content or personal details
                  associated with you by contacting us through either of
                  the channels below.
                </p>
                <div className="rounded-xl border border-purple-400/20 bg-purple-500/6 p-4">
                  <p className="font-semibold text-white">
                    Content and Personal-Data Removal Requests
                  </p>
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-purple-300 hover:text-purple-200"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={`https://wa.me/${CONTACT_PHONE.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-300 hover:text-purple-200"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </p>
                  <p className="mt-2 text-sm text-gray-300">
                    We will remove the requested content or personal details
                    within 24 hours of receiving the request.
                  </p>
                </div>
                <p>
                  Please include enough information to identify the relevant
                  event, gallery, content or details. The 24-hour commitment
                  is the removal timeframe confirmed by The Luxury Booths;
                  removal from copies held independently by other people or
                  third-party services cannot be controlled by us.
                </p>
              </Section>

              <Section title="8. Third-Party Services">
                <p>
                  The website uses Google Tag Manager, Google Analytics 4
                  (GA4) and Microsoft Clarity. These tools may process
                  technical or interaction information according to their
                  configuration and their providers’ privacy practices.
                </p>
                <p>
                  This policy does not assert that any other advertising
                  trackers are in use.
                </p>
              </Section>

              <Section title="9. Changes to This Policy">
                <p>
                  This policy may be updated when our services, practices or
                  website technologies change. The date shown below indicates
                  when this page was last updated.
                </p>
              </Section>

              <Section title="10. Contact">
                <p>For privacy questions or requests, contact us at:</p>
                <ContactDetails />
              </Section>
            </>
          ),
        }

      case "terms":
        return {
          title: "Terms & Conditions",
          subtitle:
            "General terms for enquiries, bookings, payments and event services provided by The Luxury Booths.",
          content: (
            <>
              <Section title="1. Scope">
                <p>
                  These terms apply to enquiries, proposals and bookings for
                  photo booth experiences, event photography, printed
                  outputs, digital galleries and other services specifically
                  agreed between The Luxury Booths (“TLB”, “we”, “our” or
                  “us”) and the client.
                </p>
                <p>
                  A proposal, invoice, written booking confirmation or
                  separately accepted agreement may contain additional terms
                  for a particular event. Accepted booking-specific terms
                  apply to that booking.
                </p>
              </Section>

              <Section title="2. Enquiries and Availability">
                <BulletList
                  items={[
                    "An enquiry or quotation request is not a confirmed booking.",
                    "Availability is subject to checking the required equipment, team and event logistics.",
                    "An available date is not automatically reserved, and dates are allocated on a first-confirmed basis.",
                    "A verbal assurance or enquiry alone does not hold a date.",
                    "A booking is secured after the required booking payment and applicable written confirmation conditions are fulfilled.",
                  ]}
                />
              </Section>

              <Section title="3. Booking and Payment">
                <p>
                  The general booking structure is a 75% booking advance,
                  with the remaining 25% generally payable before the event
                  or first deployment. Different terms may apply where they
                  have been accepted in writing for a specific booking.
                </p>
                <BulletList
                  items={[
                    "The required booking advance must be received before artwork or production begins.",
                    "Artwork proceeds after the client has reviewed and approved the design.",
                    "A partial payment or token does not automatically secure a date or meet the required booking threshold.",
                    "The booking or token amount is non-refundable, subject to the accepted terms for the specific booking and applicable law.",
                  ]}
                />
                <p>
                  No GST number is provided in this component. Any taxes or
                  charges applicable to a specific booking should be stated
                  in its proposal or invoice.
                </p>
              </Section>

              <Section title="4. Changes to a Booking">
                <p>
                  Changes to the event date, venue, timing, selected
                  services, design or other agreed requirements may affect
                  availability, price and delivery. Changes should be
                  confirmed with TLB in writing. Any revised arrangements
                  will be communicated for the booking.
                </p>
              </Section>

              <Section title="5. Event Logistics and Service Delivery">
                <p>
                  Setup time, space, power, access, travel arrangements,
                  print quantities, operating hours and other requirements
                  depend on the selected booth, venue and confirmed package.
                  The applicable requirements should be agreed for each
                  booking.
                </p>
                <p>
                  Deliverables and digital gallery availability or timing
                  depend on the package and written booking commitment.
                  No universal setup duration, space measurement, outlet
                  specification or gallery delivery deadline is stated here.
                </p>
              </Section>

              <Section title="6. Client and Venue Coordination">
                <p>
                  The client is responsible for coordinating event access
                  and sharing relevant venue requirements with TLB in
                  advance. Venue restrictions or delays may affect service
                  delivery and should be raised as early as possible.
                </p>
              </Section>

              <Section title="7. Photographs and Promotional Use">
                <p>
                  Event photography and gallery access are provided as
                  described in the confirmed package. Receiving gallery
                  access does not by itself authorize TLB to use an
                  identifiable photograph for public promotion.
                </p>
              </Section>

              <Section title="8. Contact">
                <p>For enquiries about these terms or a booking, contact:</p>
                <ContactDetails />
              </Section>
            </>
          ),
        }

      case "cookies":
        return {
          title: "Cookie & Analytics Policy",
          subtitle:
            "Information about the measurement technologies used on The Luxury Booths website.",
          content: (
            <>
              <Section title="1. Cookies and Similar Technologies">
                <p>
                  Cookies and similar technologies may store or access
                  information on a device and may support website
                  functionality, measurement or analysis. The technologies
                  used can depend on the website’s current configuration.
                </p>
              </Section>

              <Section title="2. Technologies We Use">
                <p className="font-medium text-white">
                  Google Tag Manager (GTM)
                </p>
                <p>
                  Google Tag Manager is used to manage website tags and
                  integrations. Its presence does not by itself identify
                  every tag or service configured through it.
                </p>

                <p className="font-medium text-white">
                  Google Analytics 4 (GA4)
                </p>
                <p>
                  GA4 is used to understand website traffic and visitor
                  interactions, depending on its configuration.
                </p>

                <p className="font-medium text-white">Microsoft Clarity</p>
                <p>
                  Microsoft Clarity is used to understand how visitors
                  interact with the website. Its features and collected
                  information depend on its configuration.
                </p>
              </Section>

              <Section title="3. Managing Cookies">
                <p>
                  You can manage or delete cookies through your browser
                  settings. Blocking some cookies or similar technologies
                  may affect website functionality. A separate website
                  cookie-consent or preference mechanism has not been
                  confirmed here.
                </p>
              </Section>

              <Section title="4. Third-Party Providers">
                <p>
                  Google and Microsoft may process information under their
                  own terms and privacy practices. Please refer to the
                  providers’ current policies for details about their
                  processing.
                </p>
              </Section>

              <Section title="5. Contact">
                <p>For questions about this policy, contact:</p>
                <ContactDetails />
              </Section>
            </>
          ),
        }

      default:
        return { title: "", subtitle: "", content: null }
    }
  }

  const { title, subtitle, content } = getContent()

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="max-h-[80vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-800 p-6">
          <h2
            id="legal-modal-title"
            className="text-2xl font-bold text-gradient"
          >
            {title}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close legal information"
            className="text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>

        <div className="max-h-[60vh] space-y-6 overflow-y-auto p-6">
          {subtitle && (
            <p className="text-sm leading-6 text-gray-400">{subtitle}</p>
          )}
          {content}
        </div>

        <div className="border-t border-gray-800 p-6">
          <p className="mb-4 text-sm text-gray-400">
            Last updated: {LAST_UPDATED}
          </p>
          <Button
            onClick={onClose}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}