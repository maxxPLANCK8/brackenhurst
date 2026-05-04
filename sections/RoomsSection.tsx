"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Users, Maximize2 } from "lucide-react";

type RoomCard = {
  id: string;
  name: string;
  description: string;
  size: string;
  guests: number;
  price: string;
  image: string;
  tag: string;
};

const rooms: RoomCard[] = [
  {
    id: "single",
    name: "Single Room",
    description: "Serene and thoughtfully furnished — perfect for the solo traveller seeking quiet contemplation.",
    size: "28 m²",
    guests: 1,
    price: "From KSh 8,500",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=85",
    tag: "Peaceful",
  },
  {
    id: "twin",
    name: "Twin Room",
    description: "Light-filled and spacious with garden views — ideal for colleagues or friends on retreat.",
    size: "32 m²",
    guests: 2,
    price: "From KSh 12,000",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=85",
    tag: "Garden View",
  },
  {
    id: "double",
    name: "Double Room",
    description: "A sanctuary of calm elegance where the natural world softly enters through every window.",
    size: "35 m²",
    guests: 2,
    price: "From KSh 14,500",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=85",
    tag: "Forest View",
  },
  {
    id: "family",
    name: "Family Suite",
    description: "Generous living spaces with connecting rooms — where family gatherings become cherished memories.",
    size: "55 m²",
    guests: 4,
    price: "From KSh 22,000",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=85",
    tag: "Best Value",
  },
];

export default function RoomsSection() {
  return (
    <section id="rooms" className="py-24 lg:py-36 bg-[#F0EBE3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Accommodation</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4 text-balance"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Rest where<br />
              <em style={{ fontStyle: "italic" }}>nature breathes</em>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 font-sans font-semibold text-[#1C2B1C] border-b-2 border-[#C9A84C] pb-0.5 hover:text-[#2E4A2E] transition-colors whitespace-nowrap"
              style={{ fontSize: "0.85rem", letterSpacing: "0.05em" }}
            >
              View All Rooms
              <ChevronRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* Room cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#FDFAF5] rounded-3xl overflow-hidden card-hover cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "3/2" }}>
                <div
                  className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `url('${room.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                {/* Tag */}
                <div className="absolute top-3 left-3">
                  <span
                    className="bg-[#1C2B1C]/80 backdrop-blur-sm text-[#E8C97A] px-2.5 py-1 rounded-full"
                    style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
                  >
                    {room.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="font-serif text-[#1C2B1C] mb-2"
                  style={{ fontSize: "1.2rem", fontWeight: 500, letterSpacing: "-0.01em" }}
                >
                  {room.name}
                </h3>
                <p className="text-[#8A7F74] font-sans text-sm leading-relaxed mb-4" style={{ fontSize: "0.85rem" }}>
                  {room.description}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-[#6A5F54]">
                    <Maximize2 size={12} />
                    <span className="font-sans text-xs">{room.size}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#6A5F54]">
                    <Users size={12} />
                    <span className="font-sans text-xs">{room.guests} guest{room.guests > 1 ? "s" : ""}</span>
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <span
                    className="font-serif text-[#1C2B1C]"
                    style={{ fontSize: "0.9rem", fontWeight: 500 }}
                  >
                    {room.price}
                  </span>
                  <Link
                    href="/rooms"
                    className="flex items-center gap-1 font-sans font-semibold text-[#C9A84C] hover:text-[#A8882C] transition-colors"
                    style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
                  >
                    View
                    <ChevronRight size={12} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Book bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 text-center"
        >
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
            Make a Booking Enquiry
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
