"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { CONTACT } from "@/lib/data";

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  checkIn: string;
  checkOut: string;
  guests: string;
};

const subjects = [
  "Room Booking Enquiry",
  "Conference & Events",
  "Dining Reservation",
  "Retreat Planning",
  "General Enquiry",
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "", email: "", phone: "", subject: "", message: "",
    checkIn: "", checkOut: "", guests: "1",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        const data = await res.json();
        if (data.errors?.length) {
          setErrorMsg(data.errors.map((e: { message: string }) => e.message).join(" "));
        } else {
          setErrorMsg(data.error ?? "Something went wrong. Please try again or call us directly.");
        }
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border-2 border-[#E4DDD3] rounded-xl px-4 py-3 font-sans text-[#1C2B1C] placeholder-[#B0A89C] focus:outline-none focus:border-[#C9A84C] transition-colors bg-white text-sm";

  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 60%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/40 to-[#1C2B1C]/80" />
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
              Get in Touch
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h1
              className="font-serif text-[#FAF7F2]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
            >
              Let&apos;s plan your<br />
              <em style={{ fontStyle: "italic", color: "#E8C97A" }}>perfect visit</em>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-5 gap-14 lg:gap-20">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="section-label mb-5 block">Contact Details</span>
                <h2
                  className="font-serif text-[#1C2B1C] mb-3"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
                >
                  We&apos;d love<br />to hear from you
                </h2>
                <p className="text-[#6A5F54] font-sans leading-relaxed mb-10" style={{ fontSize: "0.95rem" }}>
                  Whether you&apos;re planning a conference, a personal retreat, or a special occasion —
                  our team will guide you every step of the way.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      icon: <Phone size={16} />,
                      label: "Phone",
                      primary: CONTACT.phone1,
                      secondary: CONTACT.phone2,
                      href: `tel:${CONTACT.phone1Raw}`,
                    },
                    {
                      icon: <Mail size={16} />,
                      label: "Email",
                      primary: CONTACT.email,
                      secondary: CONTACT.emailInfo,
                      href: `mailto:${CONTACT.email}`,
                    },
                    {
                      icon: <MapPin size={16} />,
                      label: "Location",
                      primary: "Limuru-Banana Road, Limuru",
                      secondary: `${CONTACT.county} · 20 km from Nairobi`,
                      href: CONTACT.mapsUrl,
                    },
                    {
                      icon: <Clock size={16} />,
                      label: "Office Hours",
                      primary: "Monday – Sunday",
                      secondary: "7:00 AM – 9:00 PM",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#F0EBE3] flex items-center justify-center text-[#C9A84C] shrink-0 mt-0.5">
                        {item.icon}
                      </div>
                      <div>
                        <p
                          className="text-[#8A7F74] font-sans font-medium mb-0.5"
                          style={{ fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                        >
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="font-sans text-[#1C2B1C] font-medium hover:text-[#C9A84C] transition-colors block"
                            style={{ fontSize: "0.9rem" }}
                          >
                            {item.primary}
                          </a>
                        ) : (
                          <p className="font-sans text-[#1C2B1C] font-medium" style={{ fontSize: "0.9rem" }}>
                            {item.primary}
                          </p>
                        )}
                        <p className="text-[#8A7F74] font-sans" style={{ fontSize: "0.82rem" }}>
                          {item.secondary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map preview */}
                <div className="mt-10 rounded-2xl overflow-hidden border border-[#E4DDD3]" style={{ aspectRatio: "16/9" }}>
                  <div
                    className="w-full h-full bg-[#F0EBE3] flex items-center justify-center"
                    style={{
                      backgroundImage: "url('https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=600&q=70')",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <a
                      href={CONTACT.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#1C2B1C]/80 text-[#FAF7F2] backdrop-blur-sm rounded-full px-4 py-2 font-sans font-medium text-sm hover:bg-[#1C2B1C] transition-colors"
                    >
                      Open in Maps
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Form */}
            <motion.div
              className="lg:col-span-3"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.6 }}
                    className="w-20 h-20 rounded-full bg-[#F0EBE3] flex items-center justify-center mb-6"
                  >
                    <CheckCircle size={36} className="text-[#C9A84C]" />
                  </motion.div>
                  <h3
                    className="font-serif text-[#1C2B1C] mb-3"
                    style={{ fontSize: "1.8rem", fontWeight: 500 }}
                  >
                    Message received!
                  </h3>
                  <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ maxWidth: "36ch" }}>
                    Thank you for reaching out. Our team will be in touch within 24 hours to help plan your perfect visit.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "", checkIn: "", checkOut: "", guests: "1" }); }}
                    className="mt-8 font-sans font-semibold text-[#1C2B1C] border-b-2 border-[#C9A84C] text-sm"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-[#E4DDD3]">
                  <h3
                    className="font-serif text-[#1C2B1C] mb-8"
                    style={{ fontSize: "1.5rem", fontWeight: 500 }}
                  >
                    Send us a message
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Email Address *
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+254 xxx xxx xxx"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                        Subject *
                      </label>
                      <select
                        required
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        className={inputClass}
                        style={{ cursor: "pointer" }}
                      >
                        <option value="">Select a subject</option>
                        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Booking dates (conditional) */}
                  {(form.subject === "Room Booking Enquiry" || form.subject === "Retreat Planning") && (
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          Check-in
                        </label>
                        <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          Check-out
                        </label>
                        <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          Guests
                        </label>
                        <input type="number" min="1" max="50" name="guests" value={form.guests} onChange={handleChange} className={inputClass} />
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <label className="block text-[#6A5F54] font-sans font-medium mb-1.5" style={{ fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      Your Message *
                    </label>
                    <textarea
                      required
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-red-500 font-sans text-sm mb-4">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{
                      background: "linear-gradient(135deg, #C9A84C 0%, #E8C97A 100%)",
                      fontSize: "0.8rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
