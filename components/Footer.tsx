"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Share2, Globe, X as XIcon } from "lucide-react";
import {
  CONTACT,
  FOOTER_EXPLORE,
  FOOTER_INFO,
  SITE_NAME,
} from "@/lib/data";

export default function Footer() {
  const [email,     setEmail]     = useState("");
  const [subState,  setSubState]  = useState<"idle" | "loading" | "success" | "error">("idle");
  const [subMsg,    setSubMsg]    = useState("");

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubState("loading");

    try {
      const res  = await fetch("/api/newsletter", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok) {
        setSubState("success");
        setSubMsg(data.message ?? "You are subscribed!");
        setEmail("");
      } else {
        setSubState("error");
        setSubMsg(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setSubState("error");
      setSubMsg("Network error. Please try again.");
    }
  };

  return (
    <footer className="bg-[#1C2B1C] text-[#FAF7F2]">
      {/* Gold top accent */}
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Brand + social */}
        <div className="lg:col-span-1">
          <div className="mb-6 flex items-center gap-3">
            <img src="/logo.png" alt="Brackenhurst" className="h-14 w-14 flex-shrink-0" />
            <div>
              <h2
                className="font-serif text-[#FAF7F2] mb-0.5"
                style={{ fontSize: "1.4rem", fontWeight: 600, letterSpacing: "-0.01em" }}
              >
                Brackenhurst
              </h2>
              <p
                className="text-[#C9A84C]"
                style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)" }}
              >
                Conferences &amp; Retreats
              </p>
            </div>
          </div>
          <p className="text-[#FAF7F2]/60 text-sm font-sans leading-relaxed mb-8" style={{ maxWidth: "240px" }}>
            A sanctuary of nature, stillness, and purposeful gathering in the highlands of Limuru, Kenya.
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Share2, href: CONTACT.instagram, label: "Instagram" },
              { Icon: Globe,  href: CONTACT.facebook,  label: "Facebook" },
              { Icon: XIcon,  href: CONTACT.twitter,   label: "Twitter / X" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="w-9 h-9 rounded-full border border-[#FAF7F2]/20 flex items-center justify-center text-[#FAF7F2]/60 hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Explore links */}
        <div>
          <h3
            className="text-[#C9A84C] mb-6"
            style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Explore
          </h3>
          <ul className="space-y-3">
            {FOOTER_EXPLORE.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Information links */}
        <div>
          <h3
            className="text-[#C9A84C] mb-6"
            style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Information
          </h3>
          <ul className="space-y-3">
            {FOOTER_INFO.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + newsletter */}
        <div>
          <h3
            className="text-[#C9A84C] mb-6"
            style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Get in Touch
          </h3>
          <ul className="space-y-4 mb-8">
            <li>
              <a
                href={`tel:${CONTACT.phone1Raw}`}
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <Phone size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                {CONTACT.phone1}
              </a>
            </li>
            <li>
              <a
                href={`tel:${CONTACT.phone2Raw}`}
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <Phone size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                {CONTACT.phone2}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <Mail size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                <span>{CONTACT.address}<br />{CONTACT.county}</span>
              </a>
            </li>
          </ul>

          {/* Newsletter */}
          <p
            className="text-[#FAF7F2]/50 mb-3"
            style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)" }}
          >
            Subscribe to updates
          </p>
          {subState === "success" ? (
            <p className="text-[#C9A84C] text-sm font-sans">{subMsg}</p>
          ) : (
            <form className="flex gap-2" onSubmit={handleNewsletter}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm font-sans text-[#FAF7F2] placeholder-[#FAF7F2]/30 focus:outline-none focus:border-[#C9A84C]/50 min-w-0"
              />
              <button
                type="submit"
                disabled={subState === "loading"}
                className="px-4 py-2 rounded-lg text-xs font-bold font-sans tracking-wide text-[#1C2B1C] shrink-0 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)" }}
              >
                {subState === "loading" ? "…" : "Join"}
              </button>
            </form>
          )}
          {subState === "error" && (
            <p className="text-red-400 text-xs font-sans mt-2">{subMsg}</p>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#FAF7F2]/30 text-xs font-sans">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/things-to-know" className="text-[#FAF7F2]/30 hover:text-[#FAF7F2]/60 text-xs font-sans transition-colors">
              Privacy Policy
            </Link>
            <Link href="/things-to-know" className="text-[#FAF7F2]/30 hover:text-[#FAF7F2]/60 text-xs font-sans transition-colors">
              T&amp;Cs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
