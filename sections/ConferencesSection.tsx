"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Wifi, Monitor, Wind, ChevronRight } from "lucide-react";

type VenueCard = {
  name: string;
  type: string;
  capacity: number;
  image: string;
};

const venues: VenueCard[] = [
  {
    name: "The Amphitheatre",
    type: "Outdoor",
    capacity: 200,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&q=85",
  },
  {
    name: "Main Conference Hall",
    type: "Indoor",
    capacity: 150,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=85",
  },
  {
    name: "Board Room",
    type: "Executive",
    capacity: 20,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=85",
  },
  {
    name: "Garden Pavilion",
    type: "Outdoor",
    capacity: 80,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=85",
  },
];

const amenities = [
  { icon: Wifi,    label: "High-Speed WiFi" },
  { icon: Monitor, label: "AV Equipment" },
  { icon: Wind,    label: "Climate Control" },
  { icon: Users,   label: "Breakout Rooms" },
];

export default function ConferencesSection() {
  return (
    <section id="conferences" className="py-24 lg:py-36 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label">Conferences &amp; Events</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4 text-balance"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Spaces where great<br />
              <em style={{ fontStyle: "italic" }}>ideas take root</em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "1rem" }}>
              From intimate board meetings to landmark AGMs, Brackenhurst offers a range of
              thoughtfully designed venues surrounded by nature — because the best decisions
              are made when the mind is at ease.
            </p>
            {/* Amenities */}
            <div className="flex flex-wrap gap-3">
              {amenities.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-[#F0EBE3] rounded-full px-4 py-2"
                >
                  <Icon size={13} className="text-[#C9A84C]" />
                  <span className="font-sans text-[#1C2B1C] font-medium" style={{ fontSize: "0.75rem" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Venue grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {venues.map((venue, i) => (
            <motion.div
              key={venue.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl overflow-hidden card-hover cursor-pointer"
              style={{ aspectRatio: "3/4" }}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${venue.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C2B1C]/90 via-[#1C2B1C]/30 to-transparent" />

              {/* Badge */}
              <div className="absolute top-4 left-4">
                <span
                  className="bg-[#C9A84C] text-[#1C2B1C] px-2.5 py-1 rounded-full font-sans font-bold"
                  style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  {venue.type}
                </span>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3
                  className="font-serif text-[#FAF7F2] mb-1"
                  style={{ fontSize: "1.15rem", fontWeight: 500 }}
                >
                  {venue.name}
                </h3>
                <div className="flex items-center gap-2 text-[#FAF7F2]/60">
                  <Users size={12} />
                  <span className="font-sans text-xs">Up to {venue.capacity} guests</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <Link
            href="/conferences"
            className="inline-flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full"
            style={{
              background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.9rem 2.2rem",
            }}
          >
            Plan Your Event
            <ChevronRight size={14} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-sans font-semibold text-[#1C2B1C] rounded-full border-2 border-[#1C2B1C] hover:bg-[#1C2B1C] hover:text-[#FAF7F2] transition-all"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.9rem 2.2rem",
            }}
          >
            Request a Quote
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
