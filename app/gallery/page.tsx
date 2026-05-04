import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Gallery | Brackenhurst Conferences & Retreats",
  description:
    "A visual journey through Brackenhurst — our forest, rooms, conference venues, dining spaces, and the beauty of the Limuru highlands.",
};

// TODO: Replace all Unsplash images with real Brackenhurst photography
const categories = [
  {
    label: "Grounds & Forest",
    images: [
      { src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80", alt: "Indigenous forest at Brackenhurst" },
      { src: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=800&q=80", alt: "Forest trail" },
      { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80", alt: "Natural wetland" },
      { src: "https://images.unsplash.com/photo-1585320806297-9794b3e4aaae?w=800&q=80", alt: "Manicured gardens" },
    ],
  },
  {
    label: "Accommodation",
    images: [
      { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80", alt: "Single room" },
      { src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80", alt: "Double room" },
      { src: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&q=80", alt: "Cottage exterior" },
      { src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800&q=80", alt: "Family suite" },
    ],
  },
  {
    label: "Conference Venues",
    images: [
      { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80", alt: "Clark Hall conference setup" },
      { src: "https://images.unsplash.com/photo-1558403194-611308249627?w=800&q=80", alt: "Saunders Hall" },
      { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", alt: "Lion's Den outdoor venue" },
      { src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", alt: "Reception Board Room" },
    ],
  },
  {
    label: "Dining & Spaces",
    images: [
      { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", alt: "Main dining hall" },
      { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", alt: "Muna Tree Cafe" },
      { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80", alt: "Outdoor dining" },
      { src: "https://images.unsplash.com/photo-1551183053-bf91798ee7b7?w=800&q=80", alt: "Breakfast spread" },
    ],
  },
];

export default function GalleryPage() {
  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[380px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?w=1600&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B1C]/40 to-[#1C2B1C]/80" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <span
            className="inline-flex items-center gap-3 text-[#C9A84C] mb-5"
            style={{ fontSize: "0.7rem", letterSpacing: "0.22em", textTransform: "uppercase", fontFamily: "var(--font-dm-sans)", fontWeight: 600 }}
          >
            <span className="w-8 h-px bg-[#C9A84C]" />
            Visual Journey
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Gallery
          </h1>
          <p
            className="mt-4 text-[#FAF7F2]/65 font-sans"
            style={{ fontSize: "1.05rem", maxWidth: "40ch", margin: "1rem auto 0" }}
          >
            A glimpse into life at Brackenhurst — the spaces, the nature, and the moments that matter.
          </p>
        </div>
      </section>

      {/* Gallery by category */}
      <div className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-20">
          {categories.map((cat) => (
            <div key={cat.label}>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-px bg-[#C9A84C]" />
                <h2
                  className="font-sans font-semibold text-[#C9A84C]"
                  style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
                >
                  {cat.label}
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {cat.images.map((img, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl overflow-hidden ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
                    style={{ aspectRatio: i === 0 ? "1/1" : "4/3" }}
                  >
                    <div
                      className="w-full h-full transition-transform duration-500 hover:scale-105"
                      style={{
                        backgroundImage: `url('${img.src}')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      role="img"
                      aria-label={img.alt}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-16 bg-[#1C2B1C] text-center px-6">
        <p
          className="font-serif text-[#FAF7F2] mb-2"
          style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400 }}
        >
          See it for yourself
        </p>
        <p className="text-[#FAF7F2]/60 font-sans text-sm mb-8">
          A visit to Brackenhurst is worth more than a thousand photographs.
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
