"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Conferences",  href: "/conferences" },
  { label: "Rooms",        href: "/rooms" },
  { label: "Dining",       href: "/dining" },
  { label: "Contact",      href: "/contact" },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBg = scrolled
    ? "bg-[#1C2B1C]/95 backdrop-blur-md shadow-lg shadow-[#1C2B1C]/20"
    : isHome
    ? "bg-transparent"
    : "bg-[#1C2B1C]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
        style={{ height: "var(--nav-height, 80px)" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start group">
            <span
              className="font-serif text-[#FAF7F2] leading-none transition-opacity group-hover:opacity-80"
              style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)", fontWeight: 600, letterSpacing: "-0.01em" }}
            >
              Brackenhurst
            </span>
            <span
              className="text-[#C9A84C] leading-none"
              style={{ fontSize: "0.6rem", letterSpacing: "0.25em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)" }}
            >
              Conferences &amp; Retreats
            </span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-xs font-sans font-medium tracking-[0.12em] uppercase transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#C9A84C]"
                    : "text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-[#C9A84C]"
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+254734336727"
              className="flex items-center gap-2 text-[#FAF7F2]/70 hover:text-[#FAF7F2] transition-colors text-xs font-sans tracking-wide"
            >
              <Phone size={13} />
              <span>+254 734 336 727</span>
            </a>
            <Link
              href="/contact"
              className="btn-primary text-xs px-6 py-3"
              style={{
                background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
                color: "#1C2B1C",
                fontFamily: "var(--font-dm-sans)",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "0.65rem 1.5rem",
                borderRadius: "9999px",
                transition: "all 0.3s ease",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#FAF7F2] p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#1C2B1C] flex flex-col"
            style={{ paddingTop: "var(--nav-height, 80px)" }}
          >
            <nav className="flex flex-col px-8 pt-10 gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-serif text-[#FAF7F2] hover:text-[#C9A84C] transition-colors"
                    style={{ fontSize: "clamp(2rem, 7vw, 3rem)", fontWeight: 400, letterSpacing: "-0.01em" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto px-8 pb-12 flex flex-col gap-4">
              <div className="w-16 h-px bg-[#C9A84C]/40 mb-4" />
              <a href="tel:+254734336727" className="text-[#FAF7F2]/60 text-sm font-sans tracking-wide flex items-center gap-2">
                <Phone size={14} /> +254 734 336 727
              </a>
              <a href="mailto:booking@brackenhurst.com" className="text-[#FAF7F2]/60 text-sm font-sans tracking-wide">
                booking@brackenhurst.com
              </a>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-4 w-full text-center py-4 rounded-full font-sans font-bold text-xs tracking-[0.15em] uppercase text-[#1C2B1C]"
                style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)" }}
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
