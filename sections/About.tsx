"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id="about" className="py-24 lg:py-36 bg-[#FDFAF5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Images column */}
          <div className="relative order-2 lg:order-1">
            {/* Main image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-3xl"
              style={{ aspectRatio: "4/5" }}
            >
              <motion.div style={{ y: imgY }} className="absolute inset-0 scale-110">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=900&q=85')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Floating accent image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -bottom-8 -right-6 lg:-right-10 w-48 lg:w-64 overflow-hidden rounded-2xl shadow-2xl border-4 border-[#FDFAF5]"
              style={{ aspectRatio: "4/3" }}
            >
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&q=85')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </motion.div>

            {/* Years badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute top-8 -right-4 lg:-right-6 bg-[#1C2B1C] rounded-2xl p-5 shadow-xl"
            >
              <div className="text-center">
                <span
                  className="font-serif text-[#E8C97A] block"
                  style={{ fontSize: "2.2rem", fontWeight: 500, lineHeight: 1 }}
                >
                  40+
                </span>
                <span
                  className="text-[#FAF7F2]/60 font-sans"
                  style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
                >
                  Years of<br />Excellence
                </span>
              </div>
            </motion.div>
          </div>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="section-label">Our Story</span>

              <h2
                className="font-serif text-[#1C2B1C] mt-5 mb-6 text-balance"
                style={{
                  fontSize: "clamp(2.2rem, 4vw, 3.2rem)",
                  fontWeight: 500,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                }}
              >
                Welcome to<br />
                <em style={{ fontStyle: "italic", color: "#2E4A2E" }}>Brackenhurst</em>
              </h2>

              <div className="w-12 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-6" />

              <p
                className="text-[#6A5F54] font-sans leading-relaxed mb-5"
                style={{ fontSize: "1.05rem" }}
              >
                Perched in the highlands of Limuru, 30km from Nairobi, Brackenhurst is more than a
                conference centre — it&apos;s a living, breathing sanctuary where the boundaries between
                work and wonder dissolve.
              </p>
              <p
                className="text-[#6A5F54] font-sans leading-relaxed mb-8"
                style={{ fontSize: "1.05rem" }}
              >
                Surrounded by 20 acres of indigenous forest, manicured gardens, and Kenya&apos;s endless
                sky, we exist to help individuals and organisations do their most meaningful thinking,
                connecting, and growing.
              </p>

              {/* Pillars */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { icon: "🌿", label: "Nature Immersed" },
                  { icon: "🤝", label: "Corporate Ready" },
                  { icon: "✦", label: "Deeply Personal" },
                ].map((p) => (
                  <div key={p.label} className="text-center p-4 rounded-2xl bg-[#F0EBE3]/60">
                    <div className="text-2xl mb-2">{p.icon}</div>
                    <p className="font-sans text-[#1C2B1C] font-medium" style={{ fontSize: "0.75rem", letterSpacing: "0.03em" }}>
                      {p.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/conferences"
                className="inline-flex items-center gap-2 font-sans font-semibold text-[#1C2B1C] border-b-2 border-[#C9A84C] pb-0.5 hover:text-[#2E4A2E] transition-colors"
                style={{ fontSize: "0.85rem", letterSpacing: "0.05em" }}
              >
                Discover Our Spaces
                <ChevronRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
