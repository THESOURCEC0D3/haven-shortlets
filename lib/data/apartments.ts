/** A landmark a guest actually cares about being near, with a drive time. */
export interface NearbyPlace {
  name: string;
  minutes: number;
}

export interface Apartment {
  id: string;
  slug: string;
  name: string;
  location: string;
  area: "gra" | "woji";
  /**
   * Distinct from bedroom count. A studio and a one-bedroom are BOTH
   * `bedrooms: 1`, so deriving type from bedroom count alone (as the
   * programmatic landing pages did) collapsed them together and left
   * "studio short let Port Harcourt" — a real search query — uncontested.
   */
  propertyType: "studio" | "apartment";
  bedrooms: number;
  bathrooms: number;
  size: number;
  pricePerNight: number;
  pricePerWeek: number;
  pricePerMonth: number;
  maxGuests: number;
  /**
   * How the guests actually sleep. "Sleeps 6" is ambiguous — six colleagues on
   * a corporate booking need to know whether that is three double bedrooms or
   * two doubles plus a sofa bed, and it is the most common pre-booking question
   * after price and location. This is the shortlet equivalent of a floor plan.
   */
  sleeping: string;
  /** Shortest stay accepted, in nights. */
  minimumStayNights: number;
  description: string;
  shortDescription: string;
  images: string[];
  /**
   * Per-image alt text. For a product sold on its photographs, alt text IS the
   * product description — "Executive Suite — photo 3" tells a blind guest
   * nothing about whether they want to stay there.
   */
  imageAlts?: string[];
  amenities: string[];
  /** Walk/drive times to the places guests ask about. */
  nearby: NearbyPlace[];
  /** Free-text address hint shown on the listing + used for the map link. */
  mapQuery: string;
  featured: boolean;
}

/**
 * Airbnb's guest service fee, as a percentage of the base rate.
 *
 * "About 15%" is the single figure quoted everywhere on the site — copy, FAQs,
 * metadata, and the homepage savings table's disclosed footnote. Keeping it here
 * as one constant means the comparison on a listing card can never disagree with
 * the comparison in the table — and a savings claim that contradicts itself
 * across two pages is worse than making no claim at all.
 */
export const AIRBNB_FEE_PERCENT = 15;
export const AIRBNB_FEE_MULTIPLIER = 1 + AIRBNB_FEE_PERCENT / 100;

// Integer maths (× (100 + pct) / 100) rather than × 1.15, because 1.15 is not
// exact in floating point and 75,000 × 1.15 lands on 86,249.999…, which would
// round the wrong way at the ₦500 step.
export const airbnbEquivalent = (price: number): number =>
  Math.round((price * (100 + AIRBNB_FEE_PERCENT)) / 100 / 500) * 500;

export const apartments: Apartment[] = [
  {
    id: "1",
    slug: "executive-suite-gra",
    name: "Executive Suite — GRA Phase 3",
    location: "GRA Phase 3, Port Harcourt",
    area: "gra",
    propertyType: "apartment",
    bedrooms: 3,
    bathrooms: 3,
    size: 220,
    pricePerNight: 150000,
    pricePerWeek: 900000,
    pricePerMonth: 3000000,
    maxGuests: 6,
    sleeping:
      "3 bedrooms: 2 king beds and 1 queen bed. Each bedroom is ensuite. Sleeps 6 adults comfortably with no shared rooms.",
    minimumStayNights: 2,
    nearby: [
      { name: "Peter Odili Road (banks, restaurants)", minutes: 5 },
      { name: "Port Harcourt International Airport", minutes: 30 },
      { name: "Trans-Amadi industrial area", minutes: 20 },
      { name: "Genesis / Cilantro restaurants", minutes: 7 },
    ],
    mapQuery: "GRA Phase 3, Port Harcourt, Rivers State, Nigeria",
    description:
      "Our flagship executive suite in the heart of GRA Phase 3 — Port Harcourt's most prestigious neighbourhood. Luxuriously furnished with premium Italian fittings, smart TV in every room, and a fully equipped kitchen. Ideal for oil and gas executives, expatriates, corporate delegations, and diaspora returnees who demand the very best. The apartment features 24/7 uninterrupted power supply, high-speed fibre Wi-Fi, air conditioning in every room, and a dedicated parking space. Walking distance to top restaurants, banks, and corporate offices on Peter Odili Road.",
    shortDescription:
      "Flagship luxury suite in GRA Phase 3. Premium fittings, 24/7 power, fibre Wi-Fi. Ideal for executives and expatriates.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "High-speed fibre Wi-Fi",
      "Air conditioning — all rooms",
      "Smart TV — all rooms",
      "Fully equipped kitchen",
      "Washing machine",
      "Dedicated parking",
      "CCTV security",
      "Daily housekeeping available",
      "Airport pickup available",
    ],
    featured: true,
  },
  {
    id: "2",
    slug: "deluxe-studio-gra",
    name: "Deluxe Studio — GRA Phase 2",
    location: "GRA Phase 2, Port Harcourt",
    area: "gra",
    propertyType: "studio",
    bedrooms: 1,
    bathrooms: 1,
    size: 75,
    pricePerNight: 75000,
    pricePerWeek: 450000,
    pricePerMonth: 1500000,
    maxGuests: 2,
    sleeping:
      "Open-plan studio with 1 king bed. Sleeps 2. Best suited to a solo traveller or a couple.",
    minimumStayNights: 2,
    nearby: [
      { name: "Peter Odili Road (banks, restaurants)", minutes: 6 },
      { name: "Port Harcourt International Airport", minutes: 30 },
      { name: "Trans-Amadi industrial area", minutes: 22 },
      { name: "Supermarket & pharmacy", minutes: 4 },
    ],
    mapQuery: "GRA Phase 2, Port Harcourt, Rivers State, Nigeria",
    description:
      "A tastefully furnished studio apartment in the serene GRA Phase 2. Perfect for solo business travellers, contractors on short rotations, and couples seeking a private, comfortable base in Port Harcourt. The apartment features a king-size bed, a well-equipped kitchenette, smart TV, and 24/7 power supply. Compact, efficient, and everything you need — nothing you do not.",
    shortDescription:
      "Tastefully furnished studio in GRA Phase 2. Perfect for solo travellers and couples. 24/7 power, smart TV.",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "Wi-Fi internet",
      "Air conditioning",
      "Smart TV",
      "Kitchenette",
      "CCTV security",
      "Secure parking",
    ],
    featured: true,
  },
  {
    id: "3",
    slug: "premium-2bed-woji",
    name: "Premium 2-Bedroom — Woji",
    location: "Woji, Port Harcourt",
    area: "woji",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    size: 140,
    pricePerNight: 100000,
    pricePerWeek: 600000,
    pricePerMonth: 2000000,
    maxGuests: 4,
    sleeping:
      "2 bedrooms: 1 king bed and 1 queen bed, both ensuite. Sleeps 4 with no shared rooms — suits two couples or colleagues travelling together.",
    minimumStayNights: 2,
    nearby: [
      { name: "Trans-Amadi industrial area", minutes: 15 },
      { name: "GRA", minutes: 15 },
      { name: "Port Harcourt International Airport", minutes: 35 },
      { name: "Shopping & supermarkets", minutes: 8 },
    ],
    mapQuery: "Woji, Port Harcourt, Rivers State, Nigeria",
    description:
      "A well-appointed 2-bedroom apartment in the rapidly developing Woji corridor — midway between Trans-Amadi and GRA. Ideal for small families, colleagues travelling together, or business guests who need more space. Both bedrooms are ensuite with quality fittings. The open-plan living and dining area is perfect for working or unwinding after a long day. 24/7 power supply and high-speed Wi-Fi included.",
    shortDescription:
      "Spacious 2-bedroom in Woji. Both rooms ensuite, open-plan living. Great for families and colleagues.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "High-speed Wi-Fi",
      "Air conditioning — all rooms",
      "Smart TV",
      "Fully equipped kitchen",
      "Both rooms ensuite",
      "Secure estate",
      "Parking space",
    ],
    featured: true,
  },
  {
    id: "4",
    slug: "classic-1bed-woji",
    name: "Classic 1-Bedroom — Woji",
    location: "Woji, Port Harcourt",
    area: "woji",
    propertyType: "apartment",
    bedrooms: 1,
    bathrooms: 1,
    size: 90,
    pricePerNight: 65000,
    pricePerWeek: 390000,
    pricePerMonth: 1300000,
    maxGuests: 2,
    sleeping:
      "1 separate bedroom with a queen bed, plus a living room. Sleeps 2. The separate bedroom suits guests who need to work from the living area.",
    minimumStayNights: 2,
    nearby: [
      { name: "Trans-Amadi industrial area", minutes: 18 },
      { name: "GRA", minutes: 16 },
      { name: "Port Harcourt International Airport", minutes: 35 },
      { name: "Local market & pharmacy", minutes: 6 },
    ],
    mapQuery: "Woji, Port Harcourt, Rivers State, Nigeria",
    description:
      "A comfortable and well-maintained 1-bedroom apartment in a quiet estate in Woji. Suitable for solo professionals, couples, and anyone seeking affordable quality short-let accommodation outside the GRA premium corridor. Clean, functional, and reliably powered — everything a working professional needs for a productive stay in Port Harcourt.",
    shortDescription:
      "Comfortable 1-bedroom in quiet Woji estate. Affordable quality for solo professionals and couples.",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "Wi-Fi internet",
      "Air conditioning",
      "Smart TV",
      "Equipped kitchen",
      "Secure estate",
      "Parking space",
    ],
    featured: false,
  },
  {
    id: "5",
    slug: "corporate-suite-gra",
    name: "Corporate Suite — GRA Phase 1",
    location: "GRA Phase 1, Port Harcourt",
    area: "gra",
    propertyType: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    size: 160,
    pricePerNight: 120000,
    pricePerWeek: 720000,
    pricePerMonth: 2400000,
    maxGuests: 4,
    sleeping:
      "2 bedrooms: 1 king bed and 1 twin-bed room, both ensuite. Sleeps 4. The twin room suits colleagues who need separate beds.",
    minimumStayNights: 2,
    nearby: [
      { name: "Peter Odili Road (banks, corporate offices)", minutes: 4 },
      { name: "Port Harcourt International Airport", minutes: 28 },
      { name: "Trans-Amadi industrial area", minutes: 20 },
      { name: "Restaurants & supermarkets", minutes: 5 },
    ],
    mapQuery: "GRA Phase 1, Port Harcourt, Rivers State, Nigeria",
    description:
      "A premium corporate-grade 2-bedroom suite in the exclusive GRA Phase 1 — Port Harcourt's oldest and most established highbrow neighbourhood. Designed for senior executives, corporate delegations, and high-value diaspora guests. Features a dedicated home office workspace, ultra-fast fibre internet, premium bedding, and a fully stocked kitchen. The building has a corporate reception desk and meeting room available to guests.",
    shortDescription:
      "Premium corporate suite in GRA Phase 1. Home office workspace, ultra-fast fibre. For senior executives.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "Ultra-fast fibre Wi-Fi",
      "Air conditioning — all rooms",
      "Smart TV — all rooms",
      "Home office workspace",
      "Fully stocked kitchen",
      "Premium bedding",
      "Corporate reception desk",
      "Meeting room access",
      "Airport pickup available",
      "Daily housekeeping",
    ],
    featured: true,
  },
  {
    id: "6",
    slug: "cozy-studio-woji",
    name: "Cozy Studio — Woji",
    location: "Woji, Port Harcourt",
    area: "woji",
    propertyType: "studio",
    bedrooms: 1,
    bathrooms: 1,
    size: 60,
    pricePerNight: 55000,
    pricePerWeek: 330000,
    pricePerMonth: 1100000,
    maxGuests: 2,
    sleeping:
      "Open-plan studio with 1 queen bed. Sleeps 2. Our most affordable option — compact, and everything works.",
    minimumStayNights: 3,
    nearby: [
      { name: "Trans-Amadi industrial area", minutes: 15 },
      { name: "GRA", minutes: 17 },
      { name: "Port Harcourt International Airport", minutes: 35 },
      { name: "Local market", minutes: 5 },
    ],
    mapQuery: "Woji, Port Harcourt, Rivers State, Nigeria",
    description:
      "Our most affordable studio option — cozy, clean, and fully equipped. Located in a well-maintained estate in Woji, this studio is ideal for budget-conscious business travellers, young professionals on rotation, and anyone who needs a clean, reliable base in Port Harcourt without the GRA price tag. Small but perfectly formed — everything works and nothing is broken.",
    shortDescription:
      "Affordable studio in Woji. Clean, reliable, fully equipped. Best value short-let in Port Harcourt.",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800",
    ],
    amenities: [
      "24/7 power supply",
      "Wi-Fi internet",
      "Air conditioning",
      "Smart TV",
      "Kitchenette",
      "Secure estate",
      "Parking space",
    ],
    featured: false,
  },
];

export const getFeaturedApartments = (): Apartment[] => {
  return apartments.filter((a) => a.featured);
};

export const getApartmentBySlug = (slug: string): Apartment | undefined => {
  return apartments.find((a) => a.slug === slug);
};

// --- Programmatic-SEO helpers ---------------------------------------------
// Property "type" is derived from bedroom count so we can build long-tail
// landing pages like /port-harcourt/gra/2-bedroom without adding a new field.

export type AreaSlug = Apartment["area"];

/**
 * URL-safe type slug, e.g. "2-bedroom" or "studio".
 *
 * Previously this was `${bedrooms}-bedroom` unconditionally, which meant a
 * studio and a one-bedroom both produced "1-bedroom". Two consequences:
 *  - The site's own filter UI said "Studio / 1 Bedroom" while the landing pages
 *    claimed "1-Bedroom", so the copy disagreed with itself.
 *  - "studio short let Port Harcourt" is a real, high-intent search query that
 *    had no page to rank. Three of six units are studios.
 *
 * NOTE: this changes URLs. /port-harcourt/gra/1-bedroom no longer exists (that
 * unit is a studio); /port-harcourt/gra/studio does. Safe now because the site
 * is pre-launch on a placeholder domain — after launch this would need 301
 * redirects in next.config.ts.
 */
export const typeSlugFor = (apartment: Apartment): string =>
  apartment.propertyType === "studio"
    ? "studio"
    : `${apartment.bedrooms}-bedroom`;

/** Human label for a type slug, e.g. "2-bedroom" -> "2-Bedroom". */
export const typeLabelFor = (typeSlug: string): string => {
  if (typeSlug === "studio") return "Studio";
  const n = parseInt(typeSlug, 10);
  return Number.isFinite(n) ? `${n}-Bedroom` : typeSlug;
};

export const getApartmentsByArea = (area: string): Apartment[] =>
  apartments.filter((a) => a.area === area);

export const getApartmentsByAreaAndType = (
  area: string,
  typeSlug: string,
): Apartment[] =>
  apartments.filter((a) => a.area === area && typeSlugFor(a) === typeSlug);

/**
 * Every (area, type) pair that actually has at least one listing. Used by
 * generateStaticParams so we never publish thin/empty landing pages — empty
 * pages are an SEO liability, not an asset.
 */
export const getAreaTypeCombos = (): { area: string; type: string }[] => {
  const seen = new Set<string>();
  const combos: { area: string; type: string }[] = [];
  for (const a of apartments) {
    const key = `${a.area}/${typeSlugFor(a)}`;
    if (!seen.has(key)) {
      seen.add(key);
      combos.push({ area: a.area, type: typeSlugFor(a) });
    }
  }
  return combos;
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};
