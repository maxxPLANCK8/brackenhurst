import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & News | Brackenhurst Conferences & Retreats",
  description:
    "News, stories, and insights from Brackenhurst — conservation updates, event highlights, hospitality tips, and life in the Limuru highlands.",
};

// TODO: Replace with real articles — connect to a CMS (Sanity, Contentful, or WordPress REST API)
const posts = [
  {
    category: "Conservation",
    title: "20 Years of Forest Restoration at Brackenhurst",
    excerpt: "Since 2001, our partnership with Plants For Life has transformed 40 acres of eucalyptus plantation into thriving indigenous forest. Here is what we have learned.",
    date: "March 2024",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&q=80",
    slug: "#", // TODO: Link to actual article
  },
  {
    category: "Sustainability",
    title: "How We Achieved Near-Zero Plastic on Campus",
    excerpt: "Eliminating single-use plastic from a busy conference centre is not easy. Our partnership with TakaTaka Solutions has been central to reaching a 95% recycling rate.",
    date: "January 2024",
    image: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=600&q=80",
    slug: "#",
  },
  {
    category: "Bird Watching",
    title: "The 187 Bird Species of Brackenhurst",
    excerpt: "From the African Fish Eagle to the rare Hartlaub's Turaco — a guide to the bird life that makes Brackenhurst one of Kenya's most surprising birding destinations.",
    date: "November 2023",
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&q=80",
    slug: "#",
  },
  {
    category: "Events",
    title: "Hosting Your Annual Conference in Nature: What to Expect",
    excerpt: "More organisations are choosing Brackenhurst for their annual retreats. We share what makes a nature-based conference different — and why it works.",
    date: "September 2023",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    slug: "#",
  },
  {
    category: "Hospitality",
    title: "A Season at Muna Tree Cafe",
    excerpt: "Our Muna Tree Cafe draws its name from the three historic trees that have stood on these grounds since 1914. Here is a look at what makes it a favourite among guests.",
    date: "July 2023",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    slug: "#",
  },
  {
    category: "Wellness",
    title: "Why Forests Make Better Meeting Rooms",
    excerpt: "The science of forest bathing, reduced cortisol, and improved decision-making — and why Brackenhurst's green spaces are built into our conference experience by design.",
    date: "May 2023",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
    slug: "#",
  },
];

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <div className="pt-[var(--nav-height)]">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[340px] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=85')",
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
            Stories &amp; News
            <span className="w-8 h-px bg-[#C9A84C]" />
          </span>
          <h1
            className="font-serif text-[#FAF7F2]"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em" }}
          >
            Blog &amp; News
          </h1>
        </div>
      </section>

      <div className="py-20 bg-[#FDFAF5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          {/* Featured post */}
          <div className="grid lg:grid-cols-2 gap-10 mb-20 bg-[#F0EBE3] rounded-3xl overflow-hidden">
            <div
              style={{
                minHeight: "340px",
                backgroundImage: `url('${featured.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div className="p-10 flex flex-col justify-center">
              <span
                className="inline-block text-[#C9A84C] font-sans font-semibold mb-3"
                style={{ fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
              >
                {featured.category}
              </span>
              <h2
                className="font-serif text-[#1C2B1C] mb-4"
                style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)", fontWeight: 500, lineHeight: 1.15 }}
              >
                {featured.title}
              </h2>
              <p className="text-[#6A5F54] font-sans leading-relaxed mb-6" style={{ fontSize: "0.95rem" }}>
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-[#8A7F74] font-sans text-xs">{featured.date}</span>
                <Link
                  href={featured.slug}
                  className="inline-flex items-center gap-1.5 font-sans font-semibold text-[#1C2B1C] border-b-2 border-[#C9A84C] pb-0.5 hover:text-[#2E4A2E] transition-colors text-sm"
                >
                  Read More <ChevronRight size={13} />
                </Link>
              </div>
            </div>
          </div>

          {/* Post grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post) => (
              <article key={post.title} className="bg-[#F0EBE3] rounded-3xl overflow-hidden hover:shadow-md transition-shadow">
                <div
                  className="w-full"
                  style={{
                    aspectRatio: "16/9",
                    backgroundImage: `url('${post.image}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="p-7">
                  <span
                    className="inline-block text-[#C9A84C] font-sans font-semibold mb-2"
                    style={{ fontSize: "0.6rem", letterSpacing: "0.15em", textTransform: "uppercase" }}
                  >
                    {post.category}
                  </span>
                  <h3
                    className="font-serif text-[#1C2B1C] mb-3"
                    style={{ fontSize: "1.15rem", fontWeight: 500, lineHeight: 1.25 }}
                  >
                    {post.title}
                  </h3>
                  <p className="text-[#6A5F54] font-sans leading-relaxed mb-5" style={{ fontSize: "0.88rem" }}>
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#8A7F74] font-sans text-xs">{post.date}</span>
                    <Link
                      href={post.slug}
                      className="inline-flex items-center gap-1 font-sans font-semibold text-[#1C2B1C] border-b border-[#C9A84C] pb-0.5 hover:text-[#2E4A2E] transition-colors text-xs"
                    >
                      Read <ChevronRight size={12} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="text-center text-[#8A7F74] font-sans text-sm mt-14">
            {/* TODO: Connect to CMS or WordPress for live post loading */}
            More articles coming soon. Subscribe to our newsletter for updates.
          </p>
        </div>
      </div>
    </div>
  );
}
