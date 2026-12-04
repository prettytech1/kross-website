import type { ServiceSlug } from "./services";

/**
 * PORTFOLIO DATA
 *
 * kind:
 *   "website"  → shown in a browser frame, with a "Visit live site" link
 *   "creative" → campaign / outdoor / social design
 *   "media"    → paid advertising results
 *
 * status (public label):
 *   "live"       → "Live website"
 *   "client"     → "Client project"
 *   "concept"    → "Concept project"
 *   "to-confirm" → no public label; flagged during `npm run dev`
 *
 * Only write case-study text you can stand behind. Empty fields are not rendered.
 * Website summaries below describe what each live site does (checked on the live site).
 */

export type ProjectStatus = "live" | "client" | "concept" | "to-confirm";
export type ProjectKind = "website" | "creative" | "media";

type Img = { src: string; alt: string; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  category: string;
  sector?: string;
  location?: string;
  services: ServiceSlug[];
  status: ProjectStatus;
  url?: string;
  year?: string;
  summary?: string;
  features?: string[];
  cover?: Img;
  background?: string;
  challenge?: string;
  strategy?: string;
  solution?: string;
  technologies?: string[];
  deliverables?: string[];
  results?: { value: string; label: string }[];
  resultsNote?: string;
  gallery?: Img[];
  featured?: boolean;
};

const shot = (file: string, alt: string): Img => ({ src: `/work/sites/${file}.jpg`, alt, width: 800, height: 500 });
const ad = (file: string, alt: string, width: number, height: number): Img => ({ src: `/work/ads/${file}.jpg`, alt, width, height });

export const projects: Project[] = [
  // ——— Websites (live) ———
  {
    slug: "softglambysteph",
    name: "Softglambysteph",
    kind: "website",
    category: "E-commerce & booking website",
    sector: "Beauty",
    location: "Lekki, Lagos",
    services: ["web-software-development", "branding-media-pr"],
    status: "live",
    url: "https://softglambysteph.vercel.app/",
    summary:
      "A website for a Lekki makeup studio that does two jobs at once: sells the GlowbySteph lip collection online and takes bookings for studio, home-service and bridal glam.",
    features: [
      "Online shop with shade selection and bag",
      "Studio, home-service and bridal price lists",
      "Booking calls-to-action on every section",
      "Portfolio of recent looks",
      "WhatsApp contact button",
    ],
    cover: shot("softglam-1", "Softglambysteph homepage: “Your beauty. Your confidence. Your soft glam signature.” beside a bridal makeup portrait and a GlowbySteph gloss product card."),
    gallery: [
      shot("softglam-2", "Softglambysteph shop section showing GlowbySteph lip gloss, lip liner, 2-set combo and combo bundle with prices and Add to bag buttons."),
      shot("softglam-3", "Softglambysteph “Book your glam” section introducing studio sessions, home service and bridal packages."),
    ],
    featured: true,
  },
  {
    slug: "sweetfeel",
    name: "SweetFeel",
    kind: "website",
    category: "Bakery ordering website",
    sector: "Food & celebration cakes",
    location: "Maitama, Abuja",
    services: ["web-software-development", "digital-marketing"],
    status: "live",
    url: "https://sweetfeel-eta.vercel.app/",
    summary:
      "A warm, editorial website for SweetFeel, a Maitama bakery, built to turn cake browsers into orders: signature designs, occasions and the flavour menu, each ending in an order button.",
    features: [
      "Signature cake carousel with flavour and finish details",
      "Occasion tabs from weddings to corporate",
      "Regular and custom flavour menu",
      "“Order this cake” and WhatsApp ordering throughout",
    ],
    cover: shot("sweetfeel-1", "SweetFeel homepage: “Every Slice, a Feeling” in italic serif on a chocolate-brown panel beside a white floral birthday cake, with Order Now and Explore our cakes buttons."),
    gallery: [
      shot("sweetfeel-2", "SweetFeel Signature Cakes section featuring the Golden Crown cake with its suggested flavour, finish and an Order this cake button."),
      shot("sweetfeel-3", "SweetFeel cake selector with round thumbnails of signature designs, above the For Every Occasion section with occasion tabs."),
    ],
    featured: true,
  },
  {
    slug: "pundit-creatives",
    name: "Pundit Creatives",
    kind: "website",
    category: "Studio website",
    sector: "Videography & photography",
    location: "Abuja",
    services: ["web-software-development", "branding-media-pr"],
    status: "live",
    url: "https://punditcreatives.com/",
    summary:
      "A dark, cinematic website for an Abuja videography and photography studio, built so that a business owner can watch the work and book a shoot in the same visit.",
    features: [
      "Film showcase linked to YouTube",
      "Services and packages laid out for quick comparison",
      "“Book on WhatsApp” as the primary action",
      "FAQ section to handle objections",
    ],
    cover: shot("pundit-1", "Pundit Creatives homepage: “Visuals that make your brand impossible to ignore.” on a deep green background with Book on WhatsApp and Watch our work buttons."),
    gallery: [
      shot("pundit-2", "Pundit Creatives recent work section with video thumbnails for a brand film, a property film and a restaurant promo."),
      shot("pundit-3", "Pundit Creatives services grid: brand films, reels and short-form, event coverage, photography, content production and video editing."),
    ],
    featured: true,
  },
  {
    slug: "chef-ssus-gourmet",
    name: "Chef Ssu’s Gourmet",
    kind: "website",
    category: "Catering website",
    sector: "Food & events",
    location: "Abuja",
    services: ["web-software-development"],
    status: "live",
    url: "https://chefssusgourmet-site.vercel.app/",
    summary:
      "A premium website for Chef Ssu’s Gourmet, an Abuja caterer established in 2019, presenting Nigerian and Continental catering for weddings, corporate events and private celebrations, with booking one tap away.",
    features: [
      "“Book our catering services” as the lead action",
      "Services, menu and gallery pages",
      "Founder’s story and brand promise",
      "Click-to-call and “Chat to book” on WhatsApp",
    ],
    cover: shot("chefssu-1", "Chef Ssu’s Gourmet homepage: “Exceptional Food. Unforgettable Experiences.” on a dark olive background beside photos of a catered buffet."),
    gallery: [
      shot("chefssu-2", "Chef Ssu’s Gourmet story section, “More Than Food. It’s an Experience.”, with a photo of the uniformed catering team behind a buffet."),
      shot("chefssu-3", "Chef Ssu’s Gourmet catering services section, “Every occasion, served beautifully.”, with photos of food trays and a buffet spread."),
    ],
    featured: true,
  },
  {
    slug: "pretty-cleaning-services",
    name: "Pretty Cleaning Services",
    kind: "website",
    category: "Service business website",
    sector: "Cleaning & facility services",
    location: "Abuja & Lagos",
    services: ["web-software-development", "digital-marketing"],
    status: "live",
    url: "https://prettycleaningservices.com/",
    summary:
      "A lead-generation website for a residential, commercial and facility cleaning company operating across Abuja and Lagos, designed around quote requests.",
    features: [
      "“Get a price” and free-quote calls-to-action",
      "Before-and-after imagery as proof of work",
      "Service range from residential to facility management",
      "Click-to-call and WhatsApp contact",
      "Blog for search visibility",
    ],
    cover: shot("pretty-1", "Pretty Cleaning Services homepage: “Professional Residential & Commercial Cleaning Services” with two uniformed cleaners and a Get a free quote button."),
    gallery: [
      shot("pretty-2", "Pretty Cleaning Services about section with a before-and-after photo of an office clean."),
      shot("pretty-3", "Pretty Cleaning Services list of A-to-Z cleaning services beside a before-and-after living room photo."),
    ],
    featured: true,
  },
  {
    slug: "parkview-astoria-hotels",
    name: "Parkview Astoria Hotel",
    kind: "website",
    category: "Hotel website",
    sector: "Hospitality",
    location: "Ikoyi, Lagos",
    services: ["web-software-development"],
    status: "live",
    url: "https://parkviewastoriahotels.com/",
    summary:
      "A hotel website for Parkview Astoria Hotel, Ikoyi, presenting rooms with nightly rates, the restaurant and facilities, with booking available from every screen.",
    features: [
      "Room listings with nightly rates",
      "Persistent “Book Now” button",
      "Restaurant, facilities and gallery pages",
      "Video tour on the homepage",
      "Click-to-call and WhatsApp buttons",
    ],
    cover: shot("parkview-1", "Parkview Astoria Hotel homepage: “Splendor & Serenity — Parkview Astoria Hotel Ikoyi” over a photo of the hotel frontage, with Book Rooms and Book Now buttons."),
    gallery: [
      shot("parkview-2", "Parkview Astoria Hotel introduction section, “Luxury Hotel in Ikoyi Lagos”, with an embedded video tour."),
      shot("parkview-3", "Parkview Astoria Hotel room listings showing the Deluxe Suite and Luxury Deluxe Suite with nightly prices."),
    ],
    featured: true,
  },
  {
    slug: "rain-investor",
    name: "RAIN Investor",
    kind: "website",
    category: "Investment platform website",
    sector: "Real estate investment",
    services: ["web-software-development"],
    status: "live",
    url: "https://raininvestor.com/",
    summary:
      "The public website for RAIN (Real Estate Assets Investment Notes), a Shariah-compliant real estate investment platform, introducing new issuances and leading investors into the platform.",
    features: [
      "Issuance announcements on the homepage",
      "Product walkthrough with dashboard visuals",
      "Investor sign-in and get-started flow",
      "Resources and investment reports",
    ],
    cover: shot("rain-1", "RAIN Investor homepage: banner for “The Rain Echo issuance” and the headline “Introducing a New Era for Financial Liberation” with phone and dashboard mockups."),
    gallery: [shot("rain-2", "RAIN Investor section explaining the platform with a mobile sign-in screen and an investment dashboard chart.")],
    featured: true,
  },
  {
    slug: "sady",
    name: "Sady",
    kind: "website",
    category: "Personal brand website",
    sector: "Content creation",
    location: "Abuja",
    services: ["web-software-development", "branding-media-pr"],
    status: "live",
    url: "https://sady-website.vercel.app/",
    summary:
      "An editorial personal-brand website for an Abuja videographer, content creator and digital marketer, combining her story, a lifestyle journal and her client work.",
    features: [
      "Editorial layout with serif typography",
      "Filterable lifestyle and content galleries",
      "Work, results and learning sections",
      "“Work with me” enquiry path",
    ],
    cover: shot("sady-1", "Sady homepage: large serif name “Sady”, the line “Doing life, one frame at a time.” and a portrait in an Abuja office."),
    gallery: [
      shot("sady-2", "Sady about section, “Hi, I’m Sady.”, with a photo of her working on a laptop."),
      shot("sady-3", "Sady “Little things, beautifully kept.” journal section with category filters and photo grid."),
    ],
    featured: true,
  },
  {
    slug: "ozinna",
    name: "Ozinna",
    kind: "website",
    category: "E-commerce website",
    sector: "Fashion & lifestyle",
    services: ["web-software-development"],
    status: "live",
    url: "https://ozinna.com/",
    summary:
      "An online store for Ozinna, a Nigerian fashion, lifestyle and culture platform, selling a curated selection of Nigerian designer brands alongside editorial content.",
    features: [
      "Curated multi-brand shop in naira",
      "Category browsing from dresses to menswear",
      "Editorial journal and newsletter sign-up",
      "International shipping messaging",
    ],
    cover: shot("ozinna-1", "Ozinna homepage with the Ozinna wordmark and three photos of a woman in a black two-piece outfit."),
    gallery: [shot("ozinna-2", "Ozinna new arrivals row: Freda Set, Pink Kani Shorts, Pink ALLBOYSOUT Tee and June Set with designer names and prices.")],
    featured: true,
  },
  {
    slug: "orange-culture",
    name: "Orange Culture",
    kind: "website",
    category: "E-commerce website",
    sector: "Fashion",
    location: "Lagos",
    services: ["web-software-development"],
    status: "live",
    url: "https://orangeculture.com.ng/",
    summary:
      "An e-commerce website for Orange Culture, the Lagos contemporary fashion label, with shop-by-category navigation, collections, press and stockist pages.",
    features: [
      "Shop by category and collection",
      "Currency selector and international duties notice",
      "Size guide, FAQs and stockists",
      "Press and brand story pages",
    ],
    cover: shot("orange-1", "Orange Culture homepage with the Orange Culture wordmark, navigation and an editorial photo of two models."),
    gallery: [shot("orange-2", "Orange Culture hero banner, “Welcome to Orange Culture”, with a Shop Now button over a campaign photo.")],
    featured: true,
  },

  // ——— Paid media (figures transcribed exactly from Meta Ads Manager screenshots) ———
  {
    slug: "paid-social-performance",
    name: "Meta ads results",
    kind: "media",
    category: "Paid advertising",
    sector: "E-commerce & fashion",
    services: ["digital-marketing"],
    status: "client",
    summary:
      "Engagement, sales and awareness campaigns run on Facebook and Instagram. The screenshots below are taken directly from Meta Ads Manager.",
    results: [
      { value: "1,300", label: "Messaging conversations started for $20.90 — $0.0161 each" },
      { value: "586", label: "Messaging conversations started for $23.28 — $0.0397 each" },
      { value: "266", label: "Messaging conversations started for $21.41 — $0.0805 each" },
      { value: "52", label: "Website purchases in one day across three sales campaigns, at $0.50–$0.85 each" },
      { value: "22,333", label: "People reached for $33.26 — $1.49 per 1,000" },
    ],
    resultsNote: "Source: Meta Ads Manager. Figures shown exactly as reported.",
    gallery: [
      ad("meta-messaging-fashion", "Meta Ads Manager: two active engagement campaigns for fashion brands — 1,300 messaging conversations at $0.0161 each ($20.90 spent) and 586 at $0.0397 each ($23.28 spent).", 900, 900),
      ad("meta-sales-campaigns", "Meta Ads Manager, yesterday’s figures for three active sales campaigns: 13 website purchases at $0.85, 19 at $0.51 and 20 at $0.50.", 900, 1580),
      ad("meta-messaging-campaigns", "Meta Ads Manager: two completed engagement campaigns — 93 messaging conversations ($8.46 spent) and 266 ($21.41 spent).", 900, 1242),
      ad("meta-awareness", "Meta Ads Manager awareness campaign results: 22,333 people reached and 22,963 impressions for $33.26, $1.49 per 1,000 people reached.", 507, 1014),
    ],
  },

  // ——— Brand & campaign creative ———
  {
    slug: "cashpoint-campaign",
    name: "CashPoint",
    kind: "creative",
    category: "Campaign creative",
    sector: "Fintech",
    services: ["branding-media-pr", "digital-marketing"],
    status: "to-confirm",
    cover: { src: "/work/cashpoint-campaign.jpg", alt: "CashPoint app campaign artwork: a young man holds a phone showing the CashPoint wallet screen against a bright yellow background, with the headline “Spots are filling up. Don’t dull.”", width: 1024, height: 1280 },
  },
  {
    slug: "ziba-gadgets-outdoor",
    name: "Ziba Gadgets",
    kind: "creative",
    category: "Outdoor creative",
    sector: "Consumer electronics retail",
    services: ["branding-media-pr", "digital-marketing"],
    status: "to-confirm",
    cover: { src: "/work/ziba-gadgets-billboard.jpg", alt: "Billboard artwork for Ziba Gadgets reading “Fresh Deals, Quality Gadget”, showing a smiling man in glasses holding a bag of phones and accessories, above a busy street.", width: 928, height: 1132 },
  },
  {
    slug: "alaafin-orompoto-stage-play",
    name: "Alááfin Oròmpòtò",
    kind: "creative",
    category: "Event campaign creative",
    sector: "Theatre & live events",
    services: ["branding-media-pr"],
    status: "to-confirm",
    cover: { src: "/work/alaafin-orompoto-billboard.jpg", alt: "Billboard artwork for the stage play Alááfin Oròmpòtò, featuring two costumed lead actors, the fiery play title, date, venue and ticket tiers.", width: 1200, height: 800 },
  },
  {
    slug: "favex-social-campaign",
    name: "Favex",
    kind: "creative",
    category: "Social campaign creative",
    sector: "Fintech",
    services: ["branding-media-pr", "digital-marketing"],
    status: "to-confirm",
    cover: { src: "/work/favex-social.jpg", alt: "Favex social post: a man in a green hoodie sits on top of an oversized phone showing the Favex trading app, with the line “New Week Energy”.", width: 1200, height: 1199 },
  },
  {
    slug: "morliz-beauty-palace-outdoor",
    name: "Morliz Beauty Palace",
    kind: "creative",
    category: "Outdoor creative",
    sector: "Beauty services",
    services: ["branding-media-pr"],
    status: "to-confirm",
    cover: { src: "/work/morliz-beauty-billboard.jpg", alt: "Portrait billboard for Morliz Beauty Palace listing bridal makeup, gele tying and wig making, with a grid of beauty photographs, beside a road.", width: 1200, height: 1499 },
  },
  {
    slug: "mlg-creative-studio-social",
    name: "MLG Creative Studio",
    kind: "creative",
    category: "Social creative",
    sector: "Design & print studio",
    services: ["branding-media-pr"],
    status: "to-confirm",
    cover: { src: "/work/mlg-new-month.jpg", alt: "Green new-month poster for MLG Creative Studio showing a 3D desk calendar open to September 01, with the words Design, Print and Brand.", width: 1024, height: 1536 },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const websiteProjects = projects.filter((p) => p.kind === "website");
export const creativeProjects = projects.filter((p) => p.kind === "creative");
export const featuredProjects = websiteProjects;
export const adsProject = projects.find((p) => p.kind === "media")!;
export const domainOf = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
