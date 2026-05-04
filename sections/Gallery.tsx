"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  { src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=85", alt: "Brackenhurst exterior at dusk", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=85", alt: "Guest room interior", span: "" },
  { src: "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=700&q=85", alt: "Lush gardens", span: "" },
  { src: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=700&q=85", alt: "Dining experience", span: "" },
  { src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=700&q=85", alt: "Nature trail", span: "" },
  { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=85", alt: "Conference setup", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828a9b8?w=700&q=85", alt: "Pool area", span: "" },
  { src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=700&q=85", alt: "Cycling path", span: "" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((l) => (l !== null ? (l - 1 + images.length) % images.length : 0));
  const next = () => setLightbox((l) => (l !== null ? (l + 1) % images.length : 0));

  return (
    <section id="gallery" className="py-24 lg:py-36 bg-[#F0EBE3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="section-label justify-center">Gallery</span>
          <h2
            className="font-serif text-[#1C2B1C] mt-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 500,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            A world apart,{" "}
            <em style={{ fontStyle: "italic" }}>yet close to everything</em>
          </h2>
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setLightbox(i)}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.07 }}
            className={`relative rounded-2xl overflow-hidden group ${img.span}`}
            >
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${img.src}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 bg-[#1C2B1C]/0 group-hover:bg-[#1C2B1C]/30 transition-colors duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100">
                  <span className="text-white text-lg">+</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1C2B1C]/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightbox].src.replace(/w=\d+/, "w=1200")}
                alt={images[lightbox].alt}
                className="w-full h-full object-cover"
                style={{ maxHeight: "80vh" }}
              />
              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1C2B1C]/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1C2B1C] transition-colors"
              >
                <X size={18} />
              </button>
              {/* Prev */}
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1C2B1C]/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1C2B1C] transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              {/* Next */}
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1C2B1C]/70 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#1C2B1C] transition-colors"
              >
                <ChevronRight size={18} />
              </button>
              {/* Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#1C2B1C]/70 backdrop-blur-sm text-white rounded-full px-4 py-1.5">
                <span className="font-sans text-xs">{lightbox + 1} / {images.length}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
