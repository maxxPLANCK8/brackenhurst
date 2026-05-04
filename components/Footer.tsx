"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, X as XIcon, Share2, Globe } from "lucide-react";

const links = {
  explore: [
    { label: "Conferences",      href: "/conferences" },
    { label: "Rooms & Suites",   href: "/rooms" },
    { label: "Dining",           href: "/dining" },
    { label: "Green Spaces",     href: "/#experiences" },
    { label: "Sustainability",   href: "/#about" },
  ],
  info: [
    { label: "About Brackenhurst", href: "/#about" },
    { label: "Book Now",           href: "/contact" },
    { label: "Contact Us",         href: "/contact" },
    { label: "Gallery",            href: "/#gallery" },
    { label: "Terms & Conditions", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#1C2B1C] text-[#FAF7F2]">
      {/* Top band */}
      <div
        className="w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C9A84C, transparent)" }}
      />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="mb-6">
            <h2
              className="font-serif text-[#FAF7F2] mb-1"
              style={{ fontSize: "1.5rem", fontWeight: 600, letterSpacing: "-0.01em" }}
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
          <p className="text-[#FAF7F2]/60 text-sm font-sans leading-relaxed mb-8" style={{ maxWidth: "240px" }}>
            A sanctuary of nature, stillness, and purposeful gathering in the highlands of Limuru, Kenya.
          </p>
          {/* Social */}
          <div className="flex gap-4">
            {[
              { Icon: Share2,  href: "#", label: "Instagram" },
              { Icon: Globe,   href: "#", label: "Facebook" },
              { Icon: XIcon,   href: "#", label: "Twitter" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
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
            {links.explore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info links */}
        <div>
          <h3
            className="text-[#C9A84C] mb-6"
            style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Information
          </h3>
          <ul className="space-y-3">
            {links.info.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3
            className="text-[#C9A84C] mb-6"
            style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            Get in Touch
          </h3>
          <ul className="space-y-4">
            <li>
              <a
                href="tel:+254734336727"
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <Phone size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                +254 734 336 727
              </a>
            </li>
            <li>
              <a
                href="mailto:booking@brackenhurst.com"
                className="flex items-start gap-3 text-[#FAF7F2]/60 hover:text-[#FAF7F2] text-sm font-sans transition-colors"
              >
                <Mail size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                booking@brackenhurst.com
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3 text-[#FAF7F2]/60 text-sm font-sans">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#C9A84C]" />
                <span>Limuru Town, Limuru<br />Kiambu County, Kenya</span>
              </div>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="mt-8">
            <p
              className="text-[#FAF7F2]/50 mb-3"
              style={{ fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)" }}
            >
              Subscribe to updates
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm font-sans text-[#FAF7F2] placeholder-[#FAF7F2]/30 focus:outline-none focus:border-[#C9A84C]/50 min-w-0"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-xs font-bold font-sans tracking-wide text-[#1C2B1C] shrink-0"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)" }}
              >
                Join
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#FAF7F2]/30 text-xs font-sans">
            © {new Date().getFullYear()} Brackenhurst Hotel &amp; Conference Centre. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="text-[#FAF7F2]/30 hover:text-[#FAF7F2]/60 text-xs font-sans transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-[#FAF7F2]/30 hover:text-[#FAF7F2]/60 text-xs font-sans transition-colors">
              T&amp;Cs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
