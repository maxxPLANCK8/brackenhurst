import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Things to Know | Brackenhurst Conferences & Retreats",
  description:
    "Practical information about staying and hosting events at Brackenhurst — check-in times, policies, accessibility, and frequently asked questions.",
};

const faqs = [
  {
    q: "Where is Brackenhurst located?",
    a: "Brackenhurst is situated on Limuru-Banana Road in Limuru, Kiambu County, Kenya — approximately 20 km northwest of Nairobi. The journey from Nairobi takes 30–45 minutes depending on traffic.",
  },
  {
    q: "What are the check-in and check-out times?",
    a: "Standard check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in and late check-out can be arranged subject to availability — please contact us in advance.",
  },
  {
    q: "Is transport from Nairobi available?",
    a: "We can assist in arranging airport transfers and transportation from Nairobi upon request. Please include this in your booking enquiry so our team can make the necessary arrangements.",
  },
  {
    q: "What accommodation options are available?",
    a: "We offer Single Rooms, Double Rooms, Triple Rooms, Quad Rooms, Family Suites, Cottages, and Dormitories — catering to individuals, couples, families, and large groups. Contact us for current availability and rates.",
  },
  {
    q: "Is WiFi available?",
    a: "Yes. Free high-speed WiFi is available throughout the property — in guest rooms, conference venues, and common areas.",
  },
  {
    q: "Are meals included with accommodation?",
    a: "Breakfast is included with most room types. Full-board and half-board arrangements, as well as conference catering packages, can be arranged. Our Main Dining Hall and Muna Tree Cafe serve a range of meals throughout the day.",
  },
  {
    q: "What conference facilities are available?",
    a: "We have six dedicated venues: Clark Hall, Saunders Hall, Muturi Hall, the Harrell Tea Room, Lion's Den (outdoor), and the Reception Board Room. Venues are equipped with AV, projectors, and WiFi. Capacities range from 20 to over 200 delegates.",
  },
  {
    q: "Can you accommodate large groups?",
    a: "Yes. Brackenhurst regularly hosts large delegations, corporate retreats, and events up to 200 delegates. We offer bespoke packages combining accommodation, catering, AV, and team activities. Contact us for a tailored quote.",
  },
  {
    q: "What activities are available on the property?",
    a: "Guests can enjoy mountain biking through tea fields and forests, bird watching (187+ species documented), forest walks, tennis, basketball, and football. Team-building activities can be arranged for group bookings.",
  },
  {
    q: "Is the property accessible for guests with disabilities?",
    a: "We are committed to making Brackenhurst accessible to all guests. Please contact us directly to discuss your specific requirements so we can make the best arrangements for your visit.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancellation terms vary by booking type. Please contact our team for the current policy applicable to your booking. We recommend confirming cancellation terms at the time of booking.",
  },
  {
    q: "How do I make a booking?",
    a: "You can reach us by email at bookings@brackenhurst.com, by phone on +254 724 256 721 or +254 748 199 552, or by submitting an enquiry through our contact form.",
  },
];

const policies = [
  { title: "Check-in", detail: "From 2:00 PM" },
  { title: "Check-out", detail: "By 11:00 AM" },
  { title: "Office Hours", detail: "Monday – Sunday, 7:00 AM – 9:00 PM" },
  { title: "WiFi", detail: "Free throughout the property" },
  { title: "Parking", detail: "Free on-site parking available" },
  { title: "Pets", detail: "Please enquire directly" },
  { title: "Smoking", detail: "Designated areas only" },
  { title: "Children", detail: "Welcome — family rooms available" },
];

export default function ThingsToKnowPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[340px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 50%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/50 to-[#1C2B1C]/82" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Guest Information
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Things to Know
          </h1>
        </div>
      </section>

      {/* Quick facts */}
      <section className="py-14 bg-[#F0EBE3] border-b border-[#E4DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {policies.map((p) => (
              <div key={p.title} className="bg-[#FDFAF5] rounded-2xl p-5">
                <p
                  className="font-sans font-semibold text-[#C9A84C] mb-1"
                  style={{ fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase" }}
                >
                  {p.title}
                </p>
                <p className="font-sans text-[#1C2B1C] font-medium" style={{ fontSize: "0.9rem" }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label">Common Questions</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-[#F0EBE3] rounded-2xl p-7">
                <h3 className="font-serif text-[#1C2B1C] mb-3" style={{ fontSize: "1.05rem", fontWeight: 500 }}>
                  {faq.q}
                </h3>
                <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "0.93rem" }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms notice */}
      <section className="py-14 bg-[#F0EBE3]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-serif text-[#1C2B1C] mb-4" style={{ fontSize: "1.4rem", fontWeight: 500 }}>
            Terms &amp; Conditions
          </h2>
          <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "0.93rem" }}>
            Full terms and conditions apply to all bookings at Brackenhurst. These will be provided at the point of booking confirmation. For any questions about our policies, please contact our team directly.
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-sans font-semibold text-[#1C2B1C] border-b-2 border-[#C9A84C] pb-0.5 hover:text-[#2E4A2E] transition-colors text-sm"
          >
            {CONTACT.email}
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#1C2B1C] text-center px-6">
        <p
          className="font-serif text-[#FAF7F2] mb-2"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", fontWeight: 400 }}
        >
          Still have questions?
        </p>
        <p className="text-[#FAF7F2]/60 font-sans text-sm mb-8">
          Our team is available every day from 7:00 AM to 9:00 PM.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full"
          style={{
            background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "0.9rem 2.5rem",
          }}
        >
          Contact Us
          <ChevronRight size={14} />
        </Link>
      </section>
    </div>
  );
}
