"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

type DishCard = {
  name: string;
  desc: string;
  image: string;
};

const dishes: DishCard[] = [
  {
    name: "Garden Breakfast",
    desc: "Farm-fresh eggs, local fruit, Kenyan honey",
    image: "https://images.unsplash.com/photo-1533089860892-a9b969df67a3?w=600&q=85",
  },
  {
    name: "Mezze Spread",
    desc: "House-made dips, seasonal greens, artisan breads",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=85",
  },
  {
    name: "Highland Grill",
    desc: "Locally sourced meats, slow-roasted over charcoal",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85",
  },
];

export default function DiningSection() {
  return (
    <section id="dining" className="py-24 lg:py-36 bg-[#1C2B1C] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="inline-flex items-center gap-3 text-[#C9A84C]"
              style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
            >
              <span className="w-8 h-px bg-[#C9A84C]" />
              Dining
            </span>

            <h2
              className="font-serif text-[#FAF7F2] mt-5 mb-6 text-balance"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              Nourish your body,{" "}
              <em style={{ fontStyle: "italic", color: "#E8C97A" }}>delight your senses</em>
            </h2>

            <div className="w-12 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-6" />

            <p
              className="text-[#FAF7F2]/60 font-sans leading-relaxed mb-5"
              style={{ fontSize: "1.05rem" }}
            >
              Our kitchen draws inspiration from Kenya&apos;s rich culinary heritage, blending traditional
              flavours with contemporary technique. Every dish is a celebration of the land we steward.
            </p>
            <p
              className="text-[#FAF7F2]/60 font-sans leading-relaxed mb-10"
              style={{ fontSize: "1.05rem" }}
            >
              From sun-drenched breakfasts on the terrace to candlelit dinners beneath the stars,
              dining at Brackenhurst is an experience in itself.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: "Farm to Table",       sub: "Locally sourced ingredients" },
                { label: "All-Day Dining",       sub: "Breakfast through dinner" },
                { label: "Dietary Options",      sub: "Veg, vegan & gluten-free" },
                { label: "Private Dining",       sub: "Events & celebrations" },
              ].map((f) => (
                <div key={f.label} className="border border-[#FAF7F2]/10 rounded-2xl p-4">
                  <p className="text-[#E8C97A] font-sans font-semibold mb-1" style={{ fontSize: "0.8rem" }}>
                    {f.label}
                  </p>
                  <p className="text-[#FAF7F2]/40 font-sans" style={{ fontSize: "0.75rem" }}>
                    {f.sub}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/dining"
              className="inline-flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.9rem 2rem",
              }}
            >
              Explore Menu
              <ChevronRight size={14} />
            </Link>
          </motion.div>

          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {/* Large main image */}
            <div
              className="col-span-2 rounded-3xl overflow-hidden"
              style={{ aspectRatio: "16/9" }}
            >
              <div
                className="w-full h-full transition-transform duration-700 hover:scale-105"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>

            {/* Two smaller images */}
            {dishes.slice(0, 2).map((dish, i) => (
              <div key={i} className="rounded-2xl overflow-hidden" style={{ aspectRatio: "1/1" }}>
                <div
                  className="relative w-full h-full transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage: `url('${dish.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2B1C]/80 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-[#FAF7F2] font-serif" style={{ fontSize: "0.9rem", fontWeight: 500 }}>
                      {dish.name}
                    </p>
                    <p className="text-[#FAF7F2]/60 font-sans" style={{ fontSize: "0.65rem" }}>
                      {dish.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
