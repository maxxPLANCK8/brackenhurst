"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Maximize2, Wifi, Coffee, Wind, ChevronRight, Bath, Tv } from "lucide-react";

type Room = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  size: string;
  guests: number;
  price: string;
  priceNote: string;
  image: string;
  images: string[];
  amenities: string[];
  tag: string;
  featured?: boolean;
};

const rooms: Room[] = [
  {
    id: "single",
    name: "Single Room",
    tagline: "Solitude, refined",
    description:
      "A carefully considered retreat for the solo traveller. Furnished with intention — every detail calibrated for rest, reflection, and renewal. The single room places you in quiet proximity to Brackenhurst's gardens.",
    size: "28 m²",
    guests: 1,
    price: "KSh 8,500",
    priceNote: "per night, bed & breakfast",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=700&q=80",
      "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=700&q=80",
    ],
    amenities: ["King Bed", "En-suite Bathroom", "Garden View", "Free WiFi", "Smart TV", "Room Service"],
    tag: "Peaceful Solitude",
  },
  {
    id: "twin",
    name: "Twin Room",
    tagline: "Shared tranquillity",
    description:
      "Light-filled and generous in space, the twin room is designed for two people who value both togetherness and personal space. With views of our manicured gardens, it offers a perfect setting for colleagues on a work retreat or friends reconnecting.",
    size: "32 m²",
    guests: 2,
    price: "KSh 12,000",
    priceNote: "per night, bed & breakfast",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=700&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80",
    ],
    amenities: ["Twin Beds", "En-suite Bathroom", "Garden View", "Free WiFi", "Smart TV", "Work Desk"],
    tag: "Garden View",
  },
  {
    id: "double",
    name: "Double Room",
    tagline: "Intimate & serene",
    description:
      "The double room balances intimacy with space. Floor-to-ceiling windows invite the outside world in — dappled forest light, birdsong at dawn, the crisp highland air. Furnished in warm earth tones that echo the landscape beyond.",
    size: "35 m²",
    guests: 2,
    price: "KSh 14,500",
    priceNote: "per night, bed & breakfast",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&q=80",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=700&q=80",
    ],
    amenities: ["King Bed", "Walk-in Shower", "Forest View", "Free WiFi", "Smart TV", "Minibar"],
    tag: "Forest View",
    featured: true,
  },
  {
    id: "family",
    name: "Family Suite",
    tagline: "Space for all",
    description:
      "Our most spacious accommodation — a suite designed to make family time feel effortless. Connecting rooms, a generous living area, and views across Brackenhurst's grounds provide the setting for memories that last.",
    size: "55 m²",
    guests: 4,
    price: "KSh 22,000",
    priceNote: "per night, bed & breakfast",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=700&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=700&q=80",
    ],
    amenities: ["2 Bedrooms", "Living Area", "Panoramic View", "Free WiFi", "Smart TVs", "Full Kitchen"],
    tag: "Best Value",
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  "Free WiFi":   <Wifi size={13} />,
  "Smart TV":    <Tv size={13} />,
  "Smart TVs":   <Tv size={13} />,
  "Room Service": <Coffee size={13} />,
  "Walk-in Shower": <Bath size={13} />,
  "En-suite Bathroom": <Bath size={13} />,
};

export default function RoomsPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/50 to-[#1C2B1C]/80" />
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
              Accommodation
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h1
              className="font-serif text-[#FAF7F2] text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
            >
              Rooms & Suites
            </h1>
            <p
              className="mt-4 text-[#FAF7F2]/65 font-sans text-balance"
              style={{ fontSize: "1.05rem", maxWidth: "40ch", margin: "1rem auto 0" }}
            >
              Every room at Brackenhurst is a private retreat within a retreat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Included amenities bar */}
      <div className="bg-[#F0EBE3] py-5 border-b border-[#E4DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap gap-6 items-center justify-center">
            {[
              { icon: <Coffee size={14} />, label: "Breakfast Included" },
              { icon: <Wifi size={14} />, label: "Free High-Speed WiFi" },
              { icon: <Wind size={14} />, label: "Climate Control" },
              { icon: <Bath size={14} />, label: "Premium Toiletries" },
            ].map((a) => (
              <div key={a.label} className="flex items-center gap-2 text-[#1C2B1C]">
                <span className="text-[#C9A84C]">{a.icon}</span>
                <span className="font-sans font-medium" style={{ fontSize: "0.8rem" }}>{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Rooms list */}
      <div className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-24">
          {rooms.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
            >
              {/* Image side */}
              <div className={`relative ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                {room.featured && (
                  <div
                    className="absolute -top-4 -right-4 z-10 bg-[#1C2B1C] rounded-2xl px-4 py-2"
                    style={{ transform: "rotate(3deg)" }}
                  >
                    <span className="text-[#C9A84C] font-sans font-bold" style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <div
                    className="w-full h-full transition-transform duration-700 hover:scale-105"
                    style={{
                      backgroundImage: `url('${room.image}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </div>
                {/* Thumbnail row */}
                <div className="flex gap-3 mt-3">
                  {room.images.slice(1).map((img, j) => (
                    <div
                      key={j}
                      className="flex-1 rounded-xl overflow-hidden"
                      style={{ aspectRatio: "4/3" }}
                    >
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundImage: `url('${img}')`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Text side */}
              <div className={i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <span
                  className="inline-block bg-[#F0EBE3] text-[#8A7F74] rounded-full px-3 py-1 font-sans font-semibold mb-4"
                  style={{ fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  {room.tag}
                </span>

                <h2
                  className="font-serif text-[#1C2B1C] mb-2"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1.1 }}
                >
                  {room.name}
                </h2>
                <p
                  className="font-serif text-[#C9A84C] italic mb-5"
                  style={{ fontSize: "1.1rem", fontWeight: 400 }}
                >
                  {room.tagline}
                </p>

                <div className="w-10 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-5" />

                <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "1rem" }}>
                  {room.description}
                </p>

                {/* Specs */}
                <div className="flex gap-6 mb-6">
                  <div className="flex items-center gap-2 text-[#1C2B1C]">
                    <Maximize2 size={14} className="text-[#C9A84C]" />
                    <span className="font-sans font-medium text-sm">{room.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1C2B1C]">
                    <Users size={14} className="text-[#C9A84C]" />
                    <span className="font-sans font-medium text-sm">Up to {room.guests} guest{room.guests > 1 ? "s" : ""}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {room.amenities.map((a) => (
                    <div
                      key={a}
                      className="flex items-center gap-1.5 bg-[#F0EBE3] rounded-full px-3 py-1.5"
                    >
                      <span className="text-[#C9A84C]">{amenityIcons[a] || <Coffee size={13} />}</span>
                      <span className="font-sans text-[#1C2B1C]" style={{ fontSize: "0.72rem", fontWeight: 500 }}>{a}</span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                  <div>
                    <p className="font-sans text-[#8A7F74] text-xs mb-1">From</p>
                    <p
                      className="font-serif text-[#1C2B1C]"
                      style={{ fontSize: "1.8rem", fontWeight: 500, lineHeight: 1 }}
                    >
                      {room.price}
                    </p>
                    <p className="font-sans text-[#8A7F74] text-xs mt-1">{room.priceNote}</p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full"
                    style={{
                      background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                      fontSize: "0.75rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      padding: "0.8rem 1.8rem",
                    }}
                  >
                    Book This Room
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
