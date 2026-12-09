export type TextureZone = "exterior" | "interior";
export type TextureCategory =
  | "Rockwall"
  | "Stucco"
  | "Graffiato"
  | "Wash Terrazzo"
  | "Travertine"
  | "Nugdi"
  | "Nova Paint"
  | "Limewash"
  | "Microcement"
  | "Color Crete"
  | "Fair Face"
  | "Sand Texture"
  | "Velvet"
  | "Epoxy Flooring";

/** Decides which bill-of-material template the estimate shows. */
export type TextureSystem = "plaster" | "paint" | "floor";

export interface TextureSpecMetric {
  icon: "sun" | "droplets" | "sliders" | "sparkles";
  title: string;
  description: string;
  label: string;
  value: string;
}

export interface TextureUseArea {
  tag: string;
  title: string;
  description: string;
  cta: string;
  /** Omit until a photo exists; a generated texture placeholder is shown instead. */
  image?: string;
}

export interface Texture {
  slug: string;
  name: string;
  shortName: string;
  category: TextureCategory;
  system: TextureSystem;
  zones: TextureZone[];
  /** Regular PKR per sq ft, turnkey (material + master karigar labour) */
  rate: number;
  /** Current offer price per sq ft. When set it is what customers pay and what every estimate uses. */
  offerRate?: number;
  /** Upper end when the rate depends on the system chosen (e.g. epoxy 700 to 7,000). `rate`/`offerRate` is the "from" price. */
  rateMax?: number;
  /** Written warranty in years. Defaults to 3. */
  warrantyYears?: number;
  /** sq ft covered by one bag of base compound, used by the bill-of-material estimate */
  coveragePerBag: number;
  badge: string;
  feature: string;
  blurb: string;
  summary: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Optional until a photo exists; set to e.g. "/images/tex-limewash.jpg" once you add one. */
  image?: string;
  gallery: { src: string; label: string }[];
  /** Flat close-up used by the shade preview when `image` shows a whole building */
  closeup?: string;
  /** Photos of our sample boards */
  samples?: string[];
  useAreasIntro: string;
  /** Short labels such as "Water-Resistant". Only list what the finish really does: it is covered by your warranty talk. */
  properties: string[];
  specs: { zone: string; thickness: string; tactility: string; curing: string };
  rating: number;
  villas: number;
  specRef: string;
  performance: TextureSpecMetric[];
  useAreas: TextureUseArea[];
  swatch: string;
}

export interface Project {
  id: string;
  /** URL slug for /projects/[slug] */
  slug: string;
  /** Surface area in sq ft when known */
  areaSqft?: number;
  title: string;
  location?: string;
  /** Matches `sectors` in data/areas.ts so the project shows on that area page */
  sector?: "DHA Lahore" | "Bahria Town" | "Gulberg" | "Johar Town" | "Model Town" | "WAPDA Town" | "Lake City";
  type: string;
  scope: string;
  completed?: string;
  description: string;
  textures: string[];
  image: string;
  /** More photos of the same job */
  gallery?: string[];
  badge?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  meta: string;
  rating: number;
  /** "google" for live Google reviews, otherwise a manually added testimonial */
  source?: "google";
  url?: string;
  /** Optional video testimonial. Provide a YouTube id or an mp4 path under /public/videos. */
  video?: { youtubeId?: string; file?: string; poster?: string };
}

export interface Faq {
  id: string;
  /** Shown on the home page. Every question is on /faq. */
  home?: boolean;
  question: string;
  answer: string;
}

export interface LeadRecord {
  ref: string;
  type: "quote" | "claim";
  name: string;
  phone: string;
  email?: string;
  area?: string;
  texture?: string;
  /** "<code> – <name>", e.g. "TR-02 – Classic Beige" */
  shade?: string;
  /** Referral code carried from ?ref= or entered by the visitor */
  referral?: string;
  /** Warranty claim: kind of issue and the original quote reference */
  issue?: string;
  quoteRef?: string;
  scope?: string;
  areaSqft?: number;
  estimate?: number;
  date?: string;
  window?: string;
  message?: string;
  createdAt: string;
}
