import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Partners | Brackenhurst Conferences & Retreats",
  description:
    "Brackenhurst's network of partners in conservation, sustainability, education, and hospitality — working together for a better highland ecosystem.",
};

// TODO: Add partner logos and verify full list of current partners
const partners = [
  {
    name: "Plants For Life",
    category: "Conservation",
    desc: "Since 2001, our foundational conservation partnership — Plants For Life has guided and supported the 30-year restoration of Brackenhurst's 40 acres of indigenous forest and wetland.",
  },
  {
    name: "Centre Ecosystem Restoration – Kenya (CER-K)",
    category: "Conservation",
    desc: "Brackenhurst donates $2 per guest night to CER-K, directly funding community-led ecosystem restoration across Kenya.",
  },
  {
    name: "TakaTaka Solutions",
    category: "Sustainability",
    desc: "Our waste management partner, helping Brackenhurst achieve up to 95% monthly waste recycling and maintain a near-zero plastic campus.",
  },
  {
    name: "Woodland Star International School",
    category: "Education",
    desc: "An eco-focused school collaborating with Brackenhurst to connect students with environmental stewardship, forest education, and sustainable practices.",
  },
];

const partnerCategories = ["Conservation", "Sustainability", "Education"];

export default function PartnersPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[340px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 50%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/50 to-[#1C2B1C]/85" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Collaboration
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Our Partners
          </h1>
          <p
            className="mt-4 text-[#FAF7F2]/65 font-sans"
            style={{ fontSize: "1.05rem", maxWidth: "44ch", margin: "1rem auto 0" }}
          >
            Working alongside organisations that share our commitment to conservation, sustainability, and community.
          </p>
        </div>
      </section>

      {/* Partners list */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label">Our Network</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Partners in purpose
            </h2>
          </div>

          {partnerCategories.map((cat) => {
            const catPartners = partners.filter((p) => p.category === cat);
            if (!catPartners.length) return null;
            return (
              <div key={cat} className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-px bg-[#C9A84C]" />
                  <h3
                    className="font-sans font-semibold text-[#C9A84C]"
                    style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
                  >
                    {cat}
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {catPartners.map((partner) => (
                    <div key={partner.name} className="bg-[#F0EBE3] rounded-2xl p-8">
                      {/* TODO: Add partner logo here */}
                      <h4 className="font-serif text-[#1C2B1C] mb-3" style={{ fontSize: "1.2rem", fontWeight: 500 }}>{partner.name}</h4>
                      <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "0.93rem" }}>{partner.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Become a partner */}
      <section className="py-20 bg-[#1C2B1C]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <span
            className="inline-flex items-center gap-3 justify-center text-[#C9A84C] mb-6"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Work With Us
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h2
            className="font-serif text-[#FAF7F2] mb-6"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 400, letterSpacing: "-0.02em" }}
          >
            Interested in partnering with Brackenhurst?
          </h2>
          <p className="text-[#FAF7F2]/65 font-sans leading-relaxed mb-8" style={{ fontSize: "0.95rem" }}>
            We welcome partnerships with organisations working in conservation, sustainability, education, and ethical hospitality. Reach out to explore what we can build together.
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 font-sans font-bold text-[#1C2B1C] rounded-full"
            style={{
              background: "linear-gradient(135deg, #C9A84C, #E8C97A)",
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.9rem 2.5rem",
            }}
          >
            Get in Touch
            <ChevronRight size={14} />
          </a>
        </div>
      </section>
    </div>
  );
}
