"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ChevronRight, Leaf, Wheat, Heart } from "lucide-react";

type Menu = {
  meal: string;
  tagline: string;
  time: string;
  description: string;
  image: string;
  dishes: string[];
  color: string;
  textColor: string;
};

const menus: Menu[] = [
  {
    meal: "Breakfast",
    tagline: "The morning ritual",
    time: "06:30 – 09:30",
    description:
      "Begin the day with a spread that honours the Kenyan highlands. Farm-fresh eggs from our resident hens, tropical fruits, freshly baked breads, Limuru tea, and locally roasted coffee.",
    image: "https://images.unsplash.com/photo-1533089860892-a9b969df67a3?w=900&q=85",
    dishes: [
      "Kenyan Highland Omelette with fresh herbs",
      "Tropical Fruit Platter with honey yoghurt",
      "Freshly Baked Breads & Preserves",
      "Uji (fermented porridge) with cinnamon",
      "Freshly Squeezed Juices",
    ],
    color: "#F0EBE3",
    textColor: "#1C2B1C",
  },
  {
    meal: "Lunch",
    tagline: "The midday pause",
    time: "12:00 – 14:30",
    description:
      "A restorative midday spread drawing on both Kenyan and international cuisine. Whether you prefer a hearty two-course meal or a light garden salad, our chefs ensure every plate is made with care.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900&q=85",
    dishes: [
      "Green Papaya Salad with roasted cashews",
      "Nyama Choma with kachumbari",
      "Vegetable Biryani with raita",
      "Lentil Dhal with chapati",
      "Seasonal Dessert of the Day",
    ],
    color: "#1C2B1C",
    textColor: "#FAF7F2",
  },
  {
    meal: "Dinner",
    tagline: "The evening table",
    time: "19:00 – 21:30",
    description:
      "As the highland air cools and the stars appear, our dining room transforms into a place of candlelit warmth. Three courses celebrating local produce, prepared with the craft of our dedicated kitchen team.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=85",
    dishes: [
      "Cream of Butternut Squash Soup",
      "Pan-Seared Tilapia with coconut sauce",
      "Slow-Roasted Lamb with rosemary jus",
      "Mushroom Risotto with truffle oil",
      "Passion Fruit Panna Cotta",
    ],
    color: "#2E4A2E",
    textColor: "#FAF7F2",
  },
];

const features = [
  { icon: <Leaf size={18} />, title: "Farm to Table",     desc: "Locally grown produce, minimal food miles" },
  { icon: <Wheat size={18} />, title: "Dietary Care",     desc: "Vegetarian, vegan, gluten-free options available" },
  { icon: <Heart size={18} />, title: "Made with Love",   desc: "Our chefs bring passion to every dish" },
  { icon: <Clock size={18} />, title: "All-Day Dining",  desc: "From early morning to late evening" },
];

export default function DiningPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[450px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 50%",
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
              Dining at Brackenhurst
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h1
              className="font-serif text-[#FAF7F2] text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
            >
              Food as a<br />
              <em style={{ fontStyle: "italic", color: "#E8C97A" }}>form of care</em>
            </h1>
            <p
              className="mt-5 text-[#FAF7F2]/65 font-sans"
              style={{ fontSize: "1.05rem", maxWidth: "44ch", margin: "1.25rem auto 0" }}
            >
              Our kitchen celebrates Kenya&apos;s finest ingredients — honouring the land that surrounds us in every dish.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features bar */}
      <section className="bg-[#FDFAF5] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-11 h-11 bg-[#F0EBE3] rounded-xl flex items-center justify-center text-[#C9A84C] mx-auto mb-3">
                  {f.icon}
                </div>
                <h3 className="font-sans font-semibold text-[#1C2B1C] text-sm mb-1">{f.title}</h3>
                <p className="text-[#8A7F74] font-sans" style={{ fontSize: "0.8rem" }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menus */}
      <div>
        {menus.map((menu, i) => (
          <section
            key={menu.meal}
            style={{ background: menu.color }}
            className="py-20 lg:py-28"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <div className={`grid lg:grid-cols-2 gap-14 lg:gap-20 items-center ${i % 2 === 1 ? "" : ""}`}>
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-3xl overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}
                  style={{ aspectRatio: "4/3" }}
                >
                  <div
                    className="w-full h-full transition-transform duration-700 hover:scale-105"
                    style={{
                      backgroundImage: `url('${menu.image}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                </motion.div>

                {/* Text */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={i % 2 === 1 ? "lg:order-1" : ""}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={13} style={{ color: "#C9A84C" }} />
                    <span
                      style={{
                        color: "#C9A84C",
                        fontSize: "0.72rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontFamily: "var(--font-dm-sans)",
                        fontWeight: 600,
                      }}
                    >
                      {menu.time}
                    </span>
                  </div>

                  <h2
                    className="font-serif mb-2"
                    style={{
                      color: menu.textColor,
                      fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                      fontWeight: 400,
                      lineHeight: 1.1,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {menu.meal}
                  </h2>
                  <p
                    className="font-serif italic mb-5"
                    style={{ color: menu.textColor, opacity: 0.6, fontSize: "1.05rem" }}
                  >
                    {menu.tagline}
                  </p>

                  <div className="w-10 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-5" />

                  <p
                    className="font-sans leading-relaxed mb-7"
                    style={{ color: menu.textColor, opacity: 0.7, fontSize: "0.97rem" }}
                  >
                    {menu.description}
                  </p>

                  {/* Dishes */}
                  <ul className="space-y-2.5">
                    {menu.dishes.map((dish) => (
                      <li
                        key={dish}
                        className="flex items-start gap-3 font-sans"
                        style={{ color: menu.textColor, opacity: 0.8, fontSize: "0.9rem" }}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] mt-1.5 shrink-0" />
                        {dish}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <section className="py-20 bg-[#FAF7F2] text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="font-serif text-[#1C2B1C] mb-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 400, letterSpacing: "-0.02em" }}
            >
              Join us at the table
            </h2>
            <p className="text-[#6A5F54] font-sans leading-relaxed mb-8" style={{ fontSize: "1rem" }}>
              For private dining, event catering, or dietary enquiries — our team would love to hear from you.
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
              Make a Reservation
              <ChevronRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
