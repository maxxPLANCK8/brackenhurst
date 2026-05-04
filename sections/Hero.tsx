"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg      = useTransform(scrollYProgress, [0, 1], ["0%",   "25%"]);
  const opacity  = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%",  "-15%"]);

  const fadeUp = {
    hidden:  { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.15 + 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    }),
  };

  return (
    <section ref={ref} className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: yBg }}
      >
        <div
          className="absolute inset-0 scale-110"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/40 via-[#1C2B1C]/30 to-[#1C2B1C]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C2B1C]/30 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
        style={{ y: yContent, opacity }}
      >
        {/* Label */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-8 h-px bg-[#C9A84C]" />
          <span
            className="text-[#C9A84C]"
            style={{ fontSize: "0.65rem", letterSpacing: "0.28em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Limuru, Kenya
          </span>
          <div className="w-8 h-px bg-[#C9A84C]" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[#FAF7F2] font-serif text-balance"
          style={{
            fontSize: "clamp(3rem, 8vw, 7.5rem)",
            fontWeight: 400,
            lineHeight: 1.0,
            letterSpacing: "-0.025em",
            maxWidth: "14ch",
          }}
        >
          Where stillness
          <br />
          <em style={{ fontStyle: "italic", color: "#E8C97A" }}>becomes</em> clarity
        </motion.h1>

        {/* Subtext */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 text-[#FAF7F2]/70 font-sans text-balance"
          style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)", maxWidth: "42ch", lineHeight: 1.65, letterSpacing: "0.01em" }}
        >
          A premier conference and retreat centre nestled in the lush highlands of Kenya.
          Reconnect with nature. Ignite your best thinking.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.9rem 2.2rem",
            }}
          >
            Book Your Stay
            <ChevronRight size={14} />
          </Link>
          <Link
            href="/#experiences"
            className="flex items-center gap-2 font-sans font-medium text-[#FAF7F2] rounded-full transition-all duration-300 hover:bg-white/10"
            style={{
              border: "1.5px solid rgba(250,247,242,0.35)",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.9rem 2.2rem",
            }}
          >
            Explore
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-16 flex items-center gap-8 md:gap-12"
        >
          {[
            { value: "20+", label: "Acres of Nature" },
            { value: "4.5★", label: "Guest Rating" },
            { value: "1,900+", label: "Happy Guests" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="text-[#E8C97A] font-serif"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 500, lineHeight: 1 }}
              >
                {stat.value}
              </div>
              <div
                className="text-[#FAF7F2]/50 font-sans mt-1"
                style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        style={{ opacity }}
      >
        <span
          className="text-[#FAF7F2]/40 font-sans"
          style={{ fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={14} className="text-[#FAF7F2]/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
