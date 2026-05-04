"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { platform: "Google", score: 4.5, count: "1,900+", bars: [5,4,4,3,2] },
  { platform: "TripAdvisor", score: 4.5, count: "890+",  bars: [5,4,4,2,1] },
];

const categories = [
  { label: "Location",    score: 4.8 },
  { label: "Cleanliness", score: 4.6 },
  { label: "Service",     score: 4.5 },
  { label: "Value",       score: 4.3 },
];

export default function TrustBar() {
  return (
    <section className="bg-[#FAF7F2] py-16 border-b border-[#E4DDD3]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20"
        >
          {/* Central message */}
          <div className="text-center lg:text-left shrink-0">
            <p
              className="font-serif text-[#1C2B1C]"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 500, letterSpacing: "-0.01em" }}
            >
              Loved by guests worldwide
            </p>
            <div className="flex items-center gap-1 mt-2 justify-center lg:justify-start">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < 4 ? "text-[#C9A84C] fill-[#C9A84C]" : "text-[#C9A84C] fill-[#C9A84C]/50"}
                />
              ))}
              <span className="ml-2 text-[#8A7F74] font-sans text-sm">4.5 from 1,900+ reviews</span>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-20 bg-[#E4DDD3]" />

          {/* Review cards */}
          <div className="flex flex-col sm:flex-row gap-8 flex-1 w-full">
            {reviews.map((r) => (
              <div key={r.platform} className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span
                      className="font-sans font-semibold text-[#2A2A2A]"
                      style={{ fontSize: "0.8rem", letterSpacing: "0.05em" }}
                    >
                      {r.platform}
                    </span>
                    <p className="text-[#8A7F74] font-sans text-xs mt-0.5">{r.count} reviews</p>
                  </div>
                  <div className="text-right">
                    <span className="font-serif text-[#1C2B1C]" style={{ fontSize: "1.8rem", fontWeight: 500, lineHeight: 1 }}>
                      {r.score}
                    </span>
                    <span className="text-[#C9A84C] font-serif text-lg">/5</span>
                  </div>
                </div>
                {/* Star bars */}
                <div className="space-y-1.5">
                  {[5,4,3,2,1].map((star, i) => (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-[#8A7F74] font-sans text-xs w-2 shrink-0">{star}</span>
                      <div className="flex-1 h-1.5 bg-[#E4DDD3] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: "linear-gradient(90deg, #C9A84C, #E8C97A)" }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${r.bars[i] * 18}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.08 + 0.3, duration: 0.7, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-20 bg-[#E4DDD3]" />

          {/* Category scores */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 shrink-0">
            {categories.map((c) => (
              <div key={c.label}>
                <div className="flex items-baseline justify-between mb-1 gap-3">
                  <span className="text-[#8A7F74] font-sans text-xs">{c.label}</span>
                  <span className="font-serif text-[#1C2B1C] text-sm font-semibold">{c.score}</span>
                </div>
                <div className="w-full h-1 bg-[#E4DDD3] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, #1C2B1C, #2E4A2E)" }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(c.score / 5) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
