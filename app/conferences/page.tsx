"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Monitor, ChevronRight, Utensils, Music } from "lucide-react";
import { VENUES } from "@/lib/data";

const packages = [
  {
    name: "Day Conference",
    desc: "Full-day meeting with tea breaks and lunch",
    includes: ["Venue hire", "2× tea breaks", "Working lunch", "AV equipment", "Stationery"],
    price: "Contact us for rates",
  },
  {
    name: "Residential Retreat",
    desc: "Multi-night all-inclusive retreat package",
    includes: ["Venue hire", "All meals & breaks", "Accommodation", "AV equipment", "Team activities"],
    price: "Contact us for rates",
  },
  {
    name: "Bespoke Event",
    desc: "Custom package for any occasion",
    includes: ["Dedicated event planner", "Custom menu", "Décor", "Entertainment", "Transport"],
    price: "Custom quote",
  },
];

export default function ConferencesPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[450px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/40 via-[#1C2B1C]/50 to-[#1C2B1C]/85" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
              style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
            >
              <span className="w-8 h-px bg-[#C9A84C]" />
              Events &amp; Conferences
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h1
              className="font-serif text-[#FAF7F2] text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
            >
              Where great work<br />
              <em style={{ fontStyle: "italic", color: "#E8C97A" }}>finds its place</em>
            </h1>
            <p
              className="mt-5 text-[#FAF7F2]/65 font-sans"
              style={{ fontSize: "1.05rem", maxWidth: "44ch", margin: "1.25rem auto 0" }}
            >
              Six versatile venues, each set within nature, designed to elevate every meeting, retreat, and celebration.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Brackenhurst */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Users size={22} />, title: "20–200 Delegates", desc: "Venues for every scale of meeting" },
              { icon: <Monitor size={22} />, title: "Full AV Suite", desc: "Projection, video conferencing, PA system" },
              { icon: <Utensils size={22} />, title: "In-House Catering", desc: "Custom menus from our kitchen team" },
              { icon: <Music size={22} />, title: "Team Activities", desc: "Nature walks, cycling, team-building" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center p-6"
              >
                <div className="w-12 h-12 bg-[#F0EBE3] rounded-2xl flex items-center justify-center text-[#C9A84C] mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-serif text-[#1C2B1C] mb-2" style={{ fontSize: "1.1rem", fontWeight: 500 }}>
                  {item.title}
                </h3>
                <p className="text-[#8A7F74] font-sans text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="py-20 bg-[#F0EBE3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="section-label">Our Venues</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Six spaces, one vision
            </h2>
          </motion.div>

          <div className="space-y-10">
            {VENUES.map((venue, i) => (
              <motion.div
                key={venue.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className={`grid lg:grid-cols-2 gap-8 bg-[#FDFAF5] rounded-3xl overflow-hidden ${venue.highlight ? "ring-2 ring-[#C9A84C]/30" : ""}`}
              >
                <div
                  className={`relative overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}
                  style={{ minHeight: "300px" }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `url('${venue.image}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  {venue.highlight && (
                    <div className="absolute top-4 left-4 bg-[#C9A84C] text-[#1C2B1C] rounded-full px-3 py-1 font-sans font-bold text-xs">
                      Signature Venue
                    </div>
                  )}
                  <div
                    className="absolute top-4 right-4 text-[#FAF7F2] rounded-full px-3 py-1 backdrop-blur-sm"
                    style={{ background: "rgba(28,43,28,0.7)", fontSize: "0.65rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
                  >
                    {venue.type}
                  </div>
                </div>
                <div className={`p-8 lg:p-10 flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3 mb-1">
                    <Users size={14} className="text-[#C9A84C]" />
                    <span className="font-sans text-[#8A7F74] text-sm">
                      {typeof venue.capacity === "number" ? `Up to ${venue.capacity}` : venue.capacity}
                    </span>
                    <span className="text-[#E4DDD3]">·</span>
                    <span className="font-sans text-[#8A7F74] text-sm">{venue.layout}</span>
                  </div>
                  <h3
                    className="font-serif text-[#1C2B1C] mb-4"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 500, letterSpacing: "-0.01em" }}
                  >
                    {venue.name}
                  </h3>
                  <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "0.95rem" }}>
                    {venue.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {venue.features.map((f) => (
                      <span
                        key={f}
                        className="bg-[#F0EBE3] text-[#1C2B1C] rounded-full px-3 py-1.5 font-sans font-medium"
                        style={{ fontSize: "0.72rem" }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-[#1C2B1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="inline-flex items-center gap-3 justify-center text-[#C9A84C] mb-4"
              style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
            >
              <span className="w-8 h-px bg-[#C9A84C]" />
              Conference Packages
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h2
              className="font-serif text-[#FAF7F2]"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 400, letterSpacing: "-0.02em" }}
            >
              Everything you need, seamlessly delivered
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-[#2E4A2E]/40 border border-[#FAF7F2]/10 rounded-3xl p-8 hover:border-[#C9A84C]/30 transition-colors"
              >
                <h3
                  className="font-serif text-[#FAF7F2] mb-2"
                  style={{ fontSize: "1.4rem", fontWeight: 500 }}
                >
                  {pkg.name}
                </h3>
                <p className="text-[#FAF7F2]/50 font-sans text-sm mb-6">{pkg.desc}</p>
                <ul className="space-y-2 mb-8">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[#FAF7F2]/70 font-sans text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-[#FAF7F2]/10 pt-5">
                  <p
                    className="font-serif text-[#E8C97A]"
                    style={{ fontSize: "1.1rem", fontWeight: 500 }}
                  >
                    {pkg.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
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
              Request a Quote
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
