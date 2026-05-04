"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

type ExperienceCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
  accent: string;
};

const experiences: ExperienceCard[] = [
  {
    title: "Nature Walks",
    subtitle: "Forest & Gardens",
    description: "Wander through 20 acres of indigenous forest and manicured gardens. Let the sounds of Kenya's highlands restore your spirit.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=700&q=85",
    color: "#1C2B1C",
    accent: "#7A9E7A",
  },
  {
    title: "Cycling",
    subtitle: "Trails & Roads",
    description: "Explore the scenic Limuru highlands on two wheels. Guided routes for all fitness levels through tea gardens and forest paths.",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=700&q=85",
    color: "#2E4A2E",
    accent: "#9ABE9A",
  },
  {
    title: "Retreats",
    subtitle: "Mind & Spirit",
    description: "Curated wellness retreats, meditation programs, and team-building experiences that renew perspective and deepen connection.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=85",
    color: "#3D4A28",
    accent: "#A8C060",
  },
  {
    title: "Conferences",
    subtitle: "Work & Purpose",
    description: "State-of-the-art facilities in a nature-immersed setting. Where your most important meetings find the space they deserve.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=85",
    color: "#1A2A35",
    accent: "#7AA0B8",
  },
];

export default function Experiences() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="experiences" className="py-24 lg:py-36 bg-[#FDFAF5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-xl mb-16"
        >
          <span className="section-label">Experiences</span>
          <h2
            className="font-serif text-[#1C2B1C] mt-4 text-balance"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            More than a stay —<br />
            <em style={{ fontStyle: "italic" }}>a transformation</em>
          </h2>
        </motion.div>

        {/* Experience cards — horizontal scroll on mobile, grid on desktop */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: "3/4", background: exp.color }}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${exp.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, ${exp.color}F0 0%, ${exp.color}80 40%, ${exp.color}10 100%)`,
                }}
              />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                {/* Subtitle */}
                <span
                  className="font-sans font-semibold mb-2"
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: exp.accent,
                  }}
                >
                  {exp.subtitle}
                </span>

                {/* Title */}
                <h3
                  className="font-serif text-[#FAF7F2] mb-3"
                  style={{ fontSize: "1.6rem", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.01em" }}
                >
                  {exp.title}
                </h3>

                {/* Description — slides up on hover */}
                <div
                  className="overflow-hidden transition-all duration-500 ease-out"
                  style={{ maxHeight: "0", opacity: 0 }}
                >
                  <p className="text-[#FAF7F2]/70 font-sans text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>

                {/* Always visible short description */}
                <p
                  className="text-[#FAF7F2]/60 font-sans leading-relaxed group-hover:opacity-0 transition-opacity duration-300"
                  style={{ fontSize: "0.8rem" }}
                >
                  {exp.description.substring(0, 65)}...
                </p>

                {/* Hover description */}
                <p
                  className="text-[#FAF7F2]/80 font-sans leading-relaxed absolute left-6 right-6 bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ fontSize: "0.8rem" }}
                >
                  {exp.description}
                </p>
              </div>

              {/* Number */}
              <div
                className="absolute top-5 right-5 font-serif text-[#FAF7F2]/25"
                style={{ fontSize: "3rem", lineHeight: 1, fontWeight: 300 }}
              >
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
