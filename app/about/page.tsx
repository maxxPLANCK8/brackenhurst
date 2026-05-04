import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Brackenhurst Conferences & Retreats",
  description:
    "Learn about Brackenhurst — established in 1914 in the highlands of Limuru, Kenya. A century of hospitality, nature conservation, and purposeful gathering.",
};

const milestones = [
  { year: "1914", title: "Three Trees Farm", desc: "The property is established as a farm, named after the three historic muna trees that stand on the grounds." },
  { year: "1940s", title: "Wartime Refuge", desc: "During the World Wars, the property becomes a destination for British soldiers seeking rest and rehabilitation in the Kenyan highlands." },
  { year: "1964", title: "Baptist Mission", desc: "Purchased by the Baptist Mission of Kenya, the property begins its formal life as a centre for team-building, conferencing, and retreat." },
  { year: "2001", title: "Forest Restoration", desc: "In partnership with Plants For Life, a major 30-year ecological restoration project begins — converting 40 acres of eucalyptus plantation into indigenous forest." },
  { year: "Today", title: "Muna Tree Holdings", desc: "Managed by Muna Tree Holdings, Brackenhurst continues to grow as Kenya's leading nature conference and retreat centre." },
];

export default function AboutPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/50 to-[#1C2B1C]/80" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Our Story
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2] text-balance"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            About Brackenhurst
          </h1>
          <p
            className="mt-4 text-[#FAF7F2]/65 font-sans"
            style={{ fontSize: "1.05rem", maxWidth: "44ch", margin: "1rem auto 0" }}
          >
            A century of hospitality, nature, and purposeful gathering in the highlands of Limuru.
          </p>
        </div>
      </section>

      {/* Mission + tagline */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <span className="section-label">Who We Are</span>
              <h2
                className="font-serif text-[#1C2B1C] mt-5 mb-6"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                Learn. Grow. Become.
              </h2>
              <div className="w-12 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-6" />
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-5" style={{ fontSize: "1rem" }}>
                Brackenhurst is a stunning conference and retreat centre nestled in the misty tea fields and forests of the Kenyan highlands — 20 km northwest of Nairobi on the Limuru-Banana Road.
              </p>
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-5" style={{ fontSize: "1rem" }}>
                We exist to create spaces where individuals and organisations can think more clearly, connect more deeply, and emerge transformed. Surrounded by 40 acres of indigenous forest, birdsong, and the cool highland air, Brackenhurst is a place where the boundaries between work and wonder dissolve.
              </p>
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-8" style={{ fontSize: "1rem" }}>
                The centre was established in 1914 as Three Trees Farm — named after the three historic muna trees still standing on the property today. After decades as a wartime refuge and then a Baptist Mission retreat, it has grown into the fully integrated conference and retreat destination you experience today.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { stat: "1914", label: "Established" },
                  { stat: "40 ac", label: "Indigenous Forest" },
                  { stat: "187+", label: "Bird Species" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-4 rounded-2xl bg-[#F0EBE3]">
                    <p className="font-serif text-[#1C2B1C] mb-1" style={{ fontSize: "1.6rem", fontWeight: 500 }}>{s.stat}</p>
                    <p className="font-sans text-[#8A7F74]" style={{ fontSize: "0.72rem", letterSpacing: "0.05em" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div
                className="rounded-3xl overflow-hidden"
                style={{ aspectRatio: "4/5", backgroundImage: "url('https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=900&q=85')", backgroundSize: "cover", backgroundPosition: "center" }}
              />
              {/* Floating badge */}
              <div className="absolute top-8 -left-6 bg-[#1C2B1C] rounded-2xl p-5 shadow-xl">
                <div className="text-center">
                  <span className="font-serif text-[#E8C97A] block" style={{ fontSize: "2rem", fontWeight: 500, lineHeight: 1 }}>110+</span>
                  <span className="text-[#FAF7F2]/60 font-sans" style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                    Years of<br />Hospitality
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#F0EBE3]">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label">Our History</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              A century in the making
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-[#C9A84C]/30" />
            <div className="space-y-10">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-8 pl-14 relative">
                  <div className="absolute left-0 top-1 w-12 h-12 rounded-full bg-[#1C2B1C] flex items-center justify-center shrink-0">
                    <span className="font-sans text-[#C9A84C] font-bold" style={{ fontSize: "0.6rem", letterSpacing: "0.05em" }}>{m.year}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-[#1C2B1C] mb-2" style={{ fontSize: "1.2rem", fontWeight: 500 }}>{m.title}</h3>
                    <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "0.95rem" }}>{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label">Leadership</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              The people behind Brackenhurst
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {[
              { name: "John McKelvey", role: "Managing Director" },
              { name: "Nelly Ndathi", role: "General Manager" },
            ].map((person) => (
              <div
                key={person.name}
                className="bg-[#F0EBE3] rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#1C2B1C]/10 mx-auto mb-4 flex items-center justify-center">
                  <span className="font-serif text-[#1C2B1C] text-2xl">{person.name[0]}</span>
                </div>
                <h3 className="font-serif text-[#1C2B1C] mb-1" style={{ fontSize: "1.2rem", fontWeight: 500 }}>{person.name}</h3>
                <p className="text-[#8A7F74] font-sans" style={{ fontSize: "0.8rem", letterSpacing: "0.05em" }}>{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1C2B1C] text-center px-6">
        <p
          className="font-serif text-[#FAF7F2] mb-2"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400 }}
        >
          Ready to experience Brackenhurst?
        </p>
        <p className="text-[#FAF7F2]/60 font-sans text-sm mb-8">
          Plan your conference, retreat, or visit with our team.
        </p>
        <Link
          href="/contact"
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
        </Link>
      </section>
    </div>
  );
}
