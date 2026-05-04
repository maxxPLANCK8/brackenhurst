import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sustainability | Brackenhurst Conferences & Retreats",
  description:
    "Brackenhurst's commitment to sustainability: 80KW solar, zero-plastic campus, 30-year forest restoration, and partnerships that give back to the ecosystem.",
};

const initiatives = [
  {
    category: "Energy",
    items: [
      { title: "80 KW Solar System", desc: "A grid-tie solar installation offsets 31% of total energy consumption and reduces carbon emissions by an estimated 35 tonnes of CO₂ annually." },
      { title: "Solar Hot Water", desc: "Solar hot water systems supply guest accommodation throughout the property, further reducing reliance on grid electricity." },
      { title: "Natural Lighting", desc: "Translucent roofing in rooms maximises natural light, reducing daytime energy use without compromising comfort." },
    ],
  },
  {
    category: "Water",
    items: [
      { title: "On-Site Water Treatment", desc: "Brackenhurst treats and bottles its own water in reusable glass containers — eliminating plastic water bottles across the campus." },
      { title: "Water Conservation", desc: "Systems across the property are designed to minimise waste, with ongoing monitoring of usage and efficiency." },
    ],
  },
  {
    category: "Waste",
    items: [
      { title: "Near-Zero Plastic Campus", desc: "Single-use plastic bottles have been virtually eliminated from the campus. A significant achievement in a region where plastic remains prevalent." },
      { title: "TakaTaka Solutions Partnership", desc: "In partnership with TakaTaka Solutions, Brackenhurst recycles up to 95% of its monthly waste — setting a high benchmark for hospitality sustainability in Kenya." },
    ],
  },
  {
    category: "Forest & Biodiversity",
    items: [
      { title: "30-Year Restoration Project", desc: "Since 2001, in partnership with Plants For Life, Brackenhurst has been restoring 40 acres of indigenous forest and wetland — converting former eucalyptus plantation back to native habitat." },
      { title: "Invasive Species Removal", desc: "Ongoing removal of invasive plant species and rehabilitation of soil structure supports the long-term recovery of the ecosystem." },
      { title: "Nursery & Seed Bank", desc: "An on-site nursery and seed bank features rare African plant species, supporting both the restoration project and broader regional conservation efforts." },
    ],
  },
  {
    category: "Food & Agriculture",
    items: [
      { title: "Organic Kitchen Garden", desc: "An on-site organic vegetable garden supplies fresh produce directly to the kitchen, reducing food miles and supporting chemical-free growing." },
      { title: "On-Campus Firewood", desc: "Firewood is sourced from a managed timber plantation on the property — reducing deforestation pressure on surrounding areas." },
      { title: "Permaculture Integration", desc: "Permaculture principles are woven into operations across the campus, from waste management to garden design." },
    ],
  },
  {
    category: "Community",
    items: [
      { title: "$2 Per Guest Donation", desc: "For every guest night, Brackenhurst donates $2 to Centre Ecosystem Restoration – Kenya (CER-K), directly funding local conservation work." },
      { title: "Woodland Star School", desc: "Collaboration with Woodland Star, an eco-focused international school, connecting the next generation with environmental stewardship." },
      { title: "Research Partnerships", desc: "Brackenhurst partners with research organisations tracking the ecological recovery of the restored forest and wetland systems." },
    ],
  },
];

export default function SustainabilityPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/50 to-[#1C2B1C]/85" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Our Commitment
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2] text-balance"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Sustainability
          </h1>
          <p
            className="mt-4 text-[#FAF7F2]/65 font-sans"
            style={{ fontSize: "1.05rem", maxWidth: "46ch", margin: "1rem auto 0" }}
          >
            Strongly committed to making Brackenhurst a sustainable campus — for our guests, our community, and the planet.
          </p>
        </div>
      </section>

      {/* Impact stats */}
      <section className="py-16 bg-[#F0EBE3] border-b border-[#E4DDD3]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: "31%", label: "Energy from Solar" },
              { stat: "35t", label: "CO₂ Saved Annually" },
              { stat: "95%", label: "Waste Recycled" },
              { stat: "40 ac", label: "Forest Restored" },
            ].map((s) => (
              <div key={s.label}>
                <p className="font-serif text-[#1C2B1C] mb-1" style={{ fontSize: "2.2rem", fontWeight: 500 }}>{s.stat}</p>
                <p className="font-sans text-[#8A7F74]" style={{ fontSize: "0.78rem", letterSpacing: "0.05em" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="section-label">Our Programmes</span>
            <h2
              className="font-serif text-[#1C2B1C] mt-4"
              style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em" }}
            >
              How we work sustainably
            </h2>
          </div>

          <div className="space-y-16">
            {initiatives.map((group) => (
              <div key={group.category}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-px bg-[#C9A84C]" />
                  <h3
                    className="font-sans font-semibold text-[#C9A84C]"
                    style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
                  >
                    {group.category}
                  </h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((item) => (
                    <div key={item.title} className="bg-[#F0EBE3] rounded-2xl p-6">
                      <h4 className="font-serif text-[#1C2B1C] mb-3" style={{ fontSize: "1.1rem", fontWeight: 500 }}>{item.title}</h4>
                      <p className="text-[#6A5F54] font-sans leading-relaxed" style={{ fontSize: "0.9rem" }}>{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission quote */}
      <section className="py-20 bg-[#1C2B1C]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <span
            className="inline-flex items-center gap-3 justify-center text-[#C9A84C] mb-8"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Our Philosophy
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <blockquote
            className="font-serif text-[#FAF7F2] mb-8"
            style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400, lineHeight: 1.4, fontStyle: "italic" }}
          >
            &ldquo;We believe that caring for the land is inseparable from caring for the people who gather on it. Sustainability at Brackenhurst is not a programme — it is a practice.&rdquo;
          </blockquote>
          <Link
            href="/green-spaces"
            className="inline-flex items-center gap-2 font-sans font-medium text-[#C9A84C] hover:text-[#E8C97A] transition-colors text-sm"
          >
            Explore our green spaces
            <ChevronRight size={14} />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#F0EBE3] text-center px-6">
        <p
          className="font-serif text-[#1C2B1C] mb-2"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400 }}
        >
          Choose a venue that aligns with your values
        </p>
        <p className="text-[#6A5F54] font-sans text-sm mb-8">
          Book a conference or retreat at Brackenhurst and support conservation in action.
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
