// ─── BRACKENHURST BUSINESS DATA ────────────────────────────────────────────
// Single source of truth. Update here; all pages consume this.

// ─── CONTACT ────────────────────────────────────────────────────────────────

export const CONTACT = {
  email:        "bookings@brackenhurst.com",
  emailInfo:    "info@brackenhurst.com",
  phone1:       "+254 724 256 721",
  phone1Raw:    "+254724256721",
  phone2:       "+254 748 199 552",
  phone2Raw:    "+254748199552",
  address:      "Limuru Town, Limuru",
  county:       "Kiambu County, Kenya",
  mapsUrl:      "https://maps.google.com/?q=Brackenhurst+Conference+Centre+Limuru+Kenya",
  officeHours:  "Monday – Sunday, 7:00 AM – 9:00 PM",
  facebook:     "https://www.facebook.com/Brackenhurst/",
  // TODO: Add verified Instagram & Twitter/X handles
  instagram:    "#",
  twitter:      "#",
} as const;

// ─── ROOMS ──────────────────────────────────────────────────────────────────

export type Room = {
  id:          string;
  name:        string;
  tagline:     string;
  description: string;
  size:        string;
  guests:      number;
  /** Display price string — leave empty if not confirmed */
  price:       string;
  priceNote:   string;
  /** Unsplash placeholder — replace with real photography */
  image:       string;
  images:      string[];
  amenities:   string[];
  tag:         string;
  featured?:   boolean;
};

export const ROOMS: Room[] = [
  {
    id:          "single",
    name:        "Single Room",
    tagline:     "Solitude, refined",
    description:
      "A comfortable private room for solo travellers. Thoughtfully furnished with all essential amenities and set amidst Brackenhurst's tranquil gardens.",
    size:        "— m²", // TODO: Confirm actual room size
    guests:      1,
    price:       "", // TODO: Confirm current rate with management
    priceNote:   "per night, bed & breakfast",
    image:       "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=700&q=80",
      "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=700&q=80",
    ],
    amenities:   ["Single Bed", "En-suite Bathroom", "Garden View", "Free WiFi", "Breakfast Included"],
    tag:         "Solo Traveller",
  },
  {
    id:          "double",
    name:        "Double Room",
    tagline:     "Intimate & serene",
    description:
      "A spacious double room ideal for couples or professionals. Warm furnishings, garden or forest views, and all the comforts needed for a restful stay.",
    size:        "— m²",
    guests:      2,
    price:       "",
    priceNote:   "per night, bed & breakfast",
    image:       "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&q=80",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=700&q=80",
    ],
    amenities:   ["Double Bed", "En-suite Bathroom", "Garden View", "Free WiFi", "Breakfast Included"],
    tag:         "Most Popular",
    featured:    true,
  },
  {
    id:          "triple",
    name:        "Triple Room",
    tagline:     "Room for three",
    description:
      "A generous room accommodating up to three guests — well suited for small families or colleagues sharing a retreat.",
    size:        "— m²",
    guests:      3,
    price:       "",
    priceNote:   "per night, bed & breakfast",
    image:       "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=700&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80",
    ],
    amenities:   ["3 Beds", "En-suite Bathroom", "Garden View", "Free WiFi", "Breakfast Included"],
    tag:         "Small Groups",
  },
  {
    id:          "quad",
    name:        "Quad Room",
    tagline:     "Space for four",
    description:
      "Comfortably sleeps four guests with ample living space — ideal for team retreats, family getaways, or group bookings.",
    size:        "— m²",
    guests:      4,
    price:       "",
    priceNote:   "per night, bed & breakfast",
    image:       "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=700&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=700&q=80",
    ],
    amenities:   ["4 Beds", "En-suite Bathroom", "Garden View", "Free WiFi", "Breakfast Included"],
    tag:         "Group Stay",
  },
  {
    id:          "family-suite",
    name:        "Family Suite",
    tagline:     "Together in comfort",
    description:
      "A spacious suite with connecting rooms and a separate living area — the ideal setting for families to enjoy Brackenhurst together.",
    size:        "— m²",
    guests:      5,
    price:       "",
    priceNote:   "per night, bed & breakfast",
    image:       "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=700&q=80",
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=700&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80",
    ],
    amenities:   ["Multiple Beds", "Living Area", "En-suite Bathroom", "Free WiFi", "Breakfast Included"],
    tag:         "Family",
  },
  {
    id:          "cottage",
    name:        "Cottage",
    tagline:     "Private & self-contained",
    description:
      "A standalone cottage set within the Brackenhurst grounds. Offering privacy and independence, the cottage is perfect for extended stays or small private groups.",
    size:        "— m²",
    guests:      4,
    price:       "",
    priceNote:   "per night",
    image:       "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=700&q=80",
      "https://images.unsplash.com/photo-1465301055284-72b031b6c3fc?w=700&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=700&q=80",
    ],
    amenities:   ["Private Entrance", "Kitchenette", "Living Room", "Free WiFi", "Garden Access"],
    tag:         "Private Retreat",
  },
  {
    id:          "dormitory",
    name:        "Dormitory",
    tagline:     "Community living",
    description:
      "Affordable shared accommodation ideal for student groups, mission teams, or large delegations. Clean, well-managed, and set within our beautiful grounds.",
    size:        "— m²",
    guests:      10, // per dorm room — actual capacity TBC
    price:       "",
    priceNote:   "per person per night",
    image:       "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=700&q=80",
      "https://images.unsplash.com/photo-1519974719765-e6559eac2575?w=700&q=80",
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=700&q=80",
    ],
    amenities:   ["Bunk Beds", "Shared Bathrooms", "Storage Lockers", "Free WiFi", "Meals Available"],
    tag:         "Budget Friendly",
  },
];

// ─── CONFERENCE VENUES ───────────────────────────────────────────────────────

export type Venue = {
  id:          string;
  name:        string;
  type:        "Indoor" | "Outdoor" | "Executive" | "Hybrid";
  /** Theatre-style unless noted */
  capacity:    number | string;
  layout:      string;
  description: string;
  image:       string;
  features:    string[];
  highlight?:  boolean;
};

export const VENUES: Venue[] = [
  {
    id:          "clark",
    name:        "Clark Hall",
    type:        "Indoor",
    capacity:    120,
    layout:      "Theatre / Classroom / Banquet",
    description:
      "One of Brackenhurst's primary conference halls. Clark Hall seats up to 120 delegates theatre-style and is equipped with full AV and climate control — suitable for plenary sessions, training programmes, and formal events.",
    image:       "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=85",
    features:    ["AV Equipment", "Projector & Screen", "Climate Control", "Natural Light"],
    highlight:   true,
  },
  {
    id:          "saunders",
    name:        "Saunders Hall",
    type:        "Indoor",
    capacity:    80,
    layout:      "Theatre / Classroom / Boardroom",
    description:
      "A versatile mid-sized conference room suitable for training sessions, workshops, and breakout plenaries. Flexible seating configurations to meet your event needs.",
    image:       "https://images.unsplash.com/photo-1558403194-611308249627?w=1200&q=85",
    features:    ["Flexible Layout", "AV Equipment", "Whiteboard", "Climate Control"],
  },
  {
    id:          "muturi",
    name:        "Muturi Hall",
    type:        "Indoor",
    capacity:    60,
    layout:      "Theatre / Classroom",
    description:
      "A comfortable indoor venue for mid-size groups. Muturi Hall is well-lit and easily configured for various workshop and seminar formats.",
    image:       "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85",
    features:    ["Natural Light", "AV Ready", "Breakout Area", "WiFi"],
  },
  {
    id:          "harrell-tea-room",
    name:        "Harrell Tea Room",
    type:        "Hybrid",
    capacity:    40,
    layout:      "Dining / Workshop / Cocktail",
    description:
      "A charming indoor-outdoor space that doubles as a dining room and informal meeting venue. Ideal for working lunches, small receptions, and creative workshops.",
    image:       "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=85",
    features:    ["Indoor & Outdoor", "Catering Ready", "Natural Ambiance", "Flexible"],
  },
  {
    id:          "lions-den",
    name:        "Lion's Den",
    type:        "Outdoor",
    capacity:    "Up to 200",
    layout:      "Plenary / Cultural Evening / AGM",
    description:
      "Brackenhurst's open-air natural amphitheatre. The Lion's Den is our most iconic outdoor venue — surrounded by indigenous trees and open sky, offering a truly memorable setting for large plenary sessions, cultural evenings, and annual general meetings.",
    image:       "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=85",
    features:    ["Open Air", "Natural Acoustics", "Lighting Rig", "Stage Available"],
    highlight:   false,
  },
  {
    id:          "reception-board-room",
    name:        "Reception Board Room",
    type:        "Executive",
    capacity:    20,
    layout:      "Boardroom",
    description:
      "A refined executive meeting room designed for leadership-level discussions, interviews, and small committee meetings. Equipped with integrated AV and comfortable ergonomic seating.",
    image:       "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=85",
    features:    ["Boardroom Layout", "Video Conferencing", "Smart Screen", "Whiteboard"],
  },
];

// ─── NAV LINKS ──────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Conferences",   href: "/conferences" },
  { label: "Rooms",         href: "/rooms" },
  { label: "Dining",        href: "/dining" },
  { label: "Green Spaces",  href: "/green-spaces" },
  { label: "About",         href: "/about" },
  { label: "Contact",       href: "/contact" },
] as const;

// ─── FOOTER LINKS ────────────────────────────────────────────────────────────

export const FOOTER_EXPLORE = [
  { label: "Conferences & Events", href: "/conferences" },
  { label: "Rooms & Accommodation", href: "/rooms" },
  { label: "Dining",               href: "/dining" },
  { label: "Green Spaces",         href: "/green-spaces" },
  { label: "Things to Know",       href: "/things-to-know" },
  { label: "Sustainability",        href: "/sustainability" },
] as const;

export const FOOTER_INFO = [
  { label: "About Brackenhurst", href: "/about" },
  { label: "Gallery",            href: "/gallery" },
  { label: "Blog & News",        href: "/blog" },
  { label: "Our Partners",       href: "/partners" },
  { label: "Contact Us",         href: "/contact" },
  { label: "Terms & Conditions", href: "/things-to-know" },
] as const;

// ─── SITE META ───────────────────────────────────────────────────────────────

export const SITE_NAME    = "Brackenhurst Conferences & Retreats";
export const SITE_TAGLINE = "Kenya's premier nature conference and retreat centre, Limuru.";
export const SITE_URL     = "https://www.brackenhurst.com"; // update if custom domain changes
