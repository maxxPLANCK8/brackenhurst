"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, ChevronRight, MapPin } from "lucide-react";
import { CONTACT } from "@/lib/data";

export default function BookingSection() {
  const [checkIn,  setCheckIn]  = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests,   setGuests]   = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: navigate to booking engine with params
    const params = new URLSearchParams({
      checkIn, checkOut, guests: String(guests),
    });
    window.location.href = `/contact?${params}`;
  };

  return (
    <section
      id="booking"
      className="relative py-24 lg:py-36 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=1600&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center 60%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C2B1C]/90 via-[#1C2B1C]/75 to-[#1C2B1C]/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
              style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
            >
              <span className="w-8 h-px bg-[#C9A84C]" />
              Book Your Experience
            </span>

            <h2
              className="font-serif text-[#FAF7F2] mb-6 text-balance"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
              }}
            >
              Your retreat<br />
              <em style={{ fontStyle: "italic", color: "#E8C97A" }}>awaits you</em>
            </h2>

            <p
              className="text-[#FAF7F2]/65 font-sans leading-relaxed mb-8"
              style={{ fontSize: "1rem", maxWidth: "40ch" }}
            >
              Reserve your stay or event space today. Our team will confirm availability and
              tailor the experience to your needs.
            </p>

            {/* Trust signals */}
            <div className="flex flex-col gap-3">
              {[
                "Free cancellation up to 72 hours",
                "Secure, instant booking confirmation",
                "Personalised event planning support",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]" />
                  </div>
                  <span className="text-[#FAF7F2]/70 font-sans text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: booking form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-[#FDFAF5] rounded-3xl p-8 shadow-2xl shadow-[#1C2B1C]/40"
            >
              <h3
                className="font-serif text-[#1C2B1C] mb-6"
                style={{ fontSize: "1.5rem", fontWeight: 500, letterSpacing: "-0.01em" }}
              >
                Check Availability
              </h3>

              <div className="space-y-4">
                {/* Check-in */}
                <div>
                  <label
                    className="flex items-center gap-2 text-[#6A5F54] font-sans font-medium mb-2"
                    style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    <Calendar size={13} className="text-[#C9A84C]" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full border-2 border-[#E4DDD3] rounded-xl px-4 py-3 font-sans text-[#1C2B1C] focus:outline-none focus:border-[#C9A84C] transition-colors bg-white text-sm"
                  />
                </div>

                {/* Check-out */}
                <div>
                  <label
                    className="flex items-center gap-2 text-[#6A5F54] font-sans font-medium mb-2"
                    style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    <Calendar size={13} className="text-[#C9A84C]" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || new Date().toISOString().split("T")[0]}
                    className="w-full border-2 border-[#E4DDD3] rounded-xl px-4 py-3 font-sans text-[#1C2B1C] focus:outline-none focus:border-[#C9A84C] transition-colors bg-white text-sm"
                  />
                </div>

                {/* Guests */}
                <div>
                  <label
                    className="flex items-center gap-2 text-[#6A5F54] font-sans font-medium mb-2"
                    style={{ fontSize: "0.75rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    <Users size={13} className="text-[#C9A84C]" />
                    Number of Guests
                  </label>
                  <div className="flex items-center gap-4 border-2 border-[#E4DDD3] rounded-xl px-4 py-3 bg-white">
                    <button
                      type="button"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-8 h-8 rounded-full bg-[#F0EBE3] flex items-center justify-center text-[#1C2B1C] font-bold hover:bg-[#E4DDD3] transition-colors shrink-0"
                    >
                      −
                    </button>
                    <span className="flex-1 text-center font-sans font-medium text-[#1C2B1C]">
                      {guests} Guest{guests !== 1 ? "s" : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests(Math.min(20, guests + 1))}
                      className="w-8 h-8 rounded-full bg-[#F0EBE3] flex items-center justify-center text-[#1C2B1C] font-bold hover:bg-[#E4DDD3] transition-colors shrink-0"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 bg-[#F0EBE3] rounded-xl px-4 py-3">
                  <MapPin size={14} className="text-[#C9A84C] shrink-0" />
                  <span className="font-sans text-[#6A5F54] text-sm">Limuru, Kiambu County, Kenya</span>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                    fontSize: "0.8rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Check Availability
                  <ChevronRight size={16} />
                </button>
              </div>

              <p className="text-center text-[#8A7F74] font-sans mt-4" style={{ fontSize: "0.72rem" }}>
                Or call us:{" "}
                <a href={`tel:${CONTACT.phone1Raw}`} className="text-[#1C2B1C] font-semibold hover:text-[#C9A84C] transition-colors">
                  {CONTACT.phone1}
                </a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
