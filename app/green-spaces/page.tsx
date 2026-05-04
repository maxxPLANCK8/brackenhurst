import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Green Spaces | Brackenhurst Conferences & Retreats",
  description:
    "Explore Brackenhurst's 40 acres of indigenous forest, natural wetlands, gardens, and outdoor spaces. Home to 187+ bird species and a living ecosystem.",
};

const benefits = [
  {
    title: "Improved Sleep & Immunity",
    desc: "Research shows time spent in forests measurably improves sleep quality and strengthens the immune system.",
  },
  {
    title: "Reduced Stress",
    desc: "Forest environments lower cortisol levels and reduce anxiety — creating the mental clarity that makes great decisions possible.",
  },
  {
    title: "Enhanced Creativity",
    desc: "Nature exposure improves memory, creative reasoning, and problem-solving — ideal conditions for productive retreats.",
  },
  {
    title: "Deeper Connection",
    desc: "Time away from urban environments fosters emotional intelligence, empathy, and more meaningful collaboration.",
  },
];

const spaces = [
  {
    name: "Indigenous Forest",
    desc: "40 acres of restored indigenous forest converted from eucalyptus plantation since 2001. Walk among native trees, listen to birdsong, and breathe in the highland air.",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=900&q=85",
  },
  {
    name: "Natural Wetland",
    desc: "A living wetland ecosystem within the property, supporting biodiversity and providing a serene backdrop for reflection and mindful walks.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
  },
  {
    name: "Manicured Gardens",
    desc: "Beautifully maintained grounds surrounding the conference and accommodation areas — perfect for morning walks, outdoor sessions, and team photography.",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=900&q=85",
  },
  {
    name: "Organic Vegetable Garden",
    desc: "An on-site organic garden that supplies fresh produce to our kitchen — a living example of Brackenhurst's commitment to sustainable hospitality.",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=85",
  },
];

export default function GreenSpacesPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[65vh] min-h-[450px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 60%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/40 via-[#1C2B1C]/50 to-[#1C2B1C]/85" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Nature &amp; Outdoors
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2] text-balance"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Green Spaces
          </h1>
          <p
            className="mt-4 text-[#FAF7F2]/65 font-sans"
            style={{ fontSize: "1.05rem", maxWidth: "46ch", margin: "1rem auto 0" }}
          >
            40 acres of indigenous forest, wetlands, and gardens — a living ecosystem designed to restore, inspire, and reconnect.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">The Power of Forest</span>
              <h2
                className="font-serif text-[#1C2B1C] mt-5 mb-6"
                style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                Nature is the best conference room
              </h2>
              <div className="w-12 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-6" />
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-5" style={{ fontSize: "1rem" }}>
                Forests have always been places of refuge, revelation, and renewal. Humanity has revered them across every culture and era — and modern science now confirms what our ancestors instinctively knew.
              </p>
              <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "1rem" }}>
                At Brackenhurst, our green spaces are not incidental to your conference or retreat — they are central to it. Green spaces are some of the best places to reduce stress, communicate clearly, and develop new ideas.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { stat: "40 ac", label: "Indigenous Forest" },
                { stat: "187+", label: "Bird Species" },
                { stat: "2001", label: "Restoration Began" },
                { stat: "30 yr", label: "Ecological Project" },
              ].map((s) => (
                <div key={s.label} className="bg-[#F0EBE3] rounded-2xl p-6 text-center">
                  <p className="font-serif text-[#1C2B1C] mb-1" style={{ fontSize: "1.8rem", fontWeight: 500 }}>{s.stat}</p>
                  <p className="font-sans text-[#8A7F74]" style={{ fontSize: "0.75rem" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section className="py-20 bg-[#F0EBE3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span className="section-label">Explore the Grounds</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              Our natural spaces
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {spaces.map((space) => (
              <div key={space.name} className="bg-[#FDFAF5] rounded-3xl overflow-hidden">
                <div
                  className="w-full"
                  style={{
                    aspectRatio: "16/9",
                    backgroundImage: `url('${space.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="p-7">
                  <h3 className="font-serif text-[#1C2B1C] mb-3" style={{ fontSize: "1.3rem", fontWeight: 500 }}>{space.name}</h3>
                  <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "0.93rem" }}>{space.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                aspectRatio: "4/3",
                backgroundImage: "url('https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900&q=85')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div>
              <span className="section-label">Wildlife</span>
              <h2
                className="font-serif text-[#1C2B1C] mt-5 mb-6"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                A sanctuary for wildlife
              </h2>
              <div className="w-12 h-px bg-gradient-to-r from-[#C9A84C] to-[#E8C97A] mb-6" />
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-5" style={{ fontSize: "1rem" }}>
                The restoration of Brackenhurst's indigenous forest has brought nature back in abundance. Over 187 bird species have been documented on the property — making it a destination in itself for birdwatchers.
              </p>
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "1rem" }}>
                Returning wildlife includes Colobus monkeys, civet cats, and a wide range of indigenous plant species now thriving in the restored ecosystem.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Colobus Monkeys", "Civet Cats", "187+ Bird Species", "Indigenous Flora"].map((w) => (
                  <span
                    key={w}
                    className="bg-[#F0EBE3] text-[#1C2B1C] rounded-full px-3 py-1.5 font-sans font-medium"
                    style={{ fontSize: "0.75rem" }}
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#1C2B1C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <span
              className="inline-flex items-center gap-3 justify-center text-[#C9A84C] mb-4"
              style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
            >
              <span className="w-8 h-px bg-[#C9A84C]" />
              Why Nature Works
              <span className="w-8 h-px bg-[#C9A84C]" />
            </span>
            <h2
              className="font-serif text-[#FAF7F2]"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 400, letterSpacing: "-0.02em" }}
            >
              The science of green spaces
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-[#2E4A2E]/40 border border-[#FAF7F2]/10 rounded-3xl p-7">
                <h3 className="font-serif text-[#E8C97A] mb-3" style={{ fontSize: "1.1rem", fontWeight: 500 }}>{b.title}</h3>
                <p className="text-[#FAF7F2]/65 font-sans leading-relaxed" style={{ fontSize: "0.88rem" }}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F0EBE3] text-center px-6">
        <p
          className="font-serif text-[#1C2B1C] mb-2"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400 }}
        >
          Experience Brackenhurst&apos;s green spaces for yourself
        </p>
        <p className="text-[#6A5F54] font-sans text-sm mb-8">
          Plan a retreat, conference, or nature walk with our team.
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
          Plan Your Visit
          <ChevronRight size={14} />
        </Link>
      </section>
    </div>
  );
}
