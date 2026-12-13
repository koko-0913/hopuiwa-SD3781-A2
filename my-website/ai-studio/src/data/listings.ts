export type HomeChipCategory = "Hotels" | "Motel" | "Guesthouse" | "Resort";

export interface Listing {
  id: string;
  location: string;
  park: string;
  dates: string;
  pricePerNight: number;
  originalPrice?: number;
  rating: string;
  reviewCount: number;
  category: HomeChipCategory;
  title: string;
  subtitle: string;
  shortName: string;
  imageSrc: string;
  bookingImageSrc?: string;
  bedroomImages?: [string, string];
  gallery: string[];
  host: {
    name: string;
    yearsHosting: number;
    superhost: boolean;
    avatarSrc?: string;
  };
  capacity: {
    guests: number;
    bedrooms: number;
    beds: number;
    baths: number;
  };
  checkInDefault: string;
  checkOutDefault: string;
  longStayDiscount: number;
  cleaningFee: number;
  serviceFee: number;
  description: string;
  highlights: { title: string; detail: string }[];
  cancellationPolicy: string;
}

const IMG_YOSEMITE_CABIN = "/src/assets/images/listing_yosemite_cabin_1797123024280.jpg";
const IMG_YOSEMITE_INTERIOR = "/src/assets/images/listing_yosemite_interior_1797123024975.jpg";
const IMG_TINY_FARM = "/src/assets/images/listing_tiny_farm_house_1797123023934.jpg";
const IMG_LAKEFRONT = "/src/assets/images/listing_lakefront_villa_1797123025364.jpg";
const IMG_COASTAL = "/src/assets/images/listing_coastal_cliff_home_1797123025735.jpg";
const IMG_DESERT = "/src/assets/images/listing_desert_adobe_1797123025655.jpg";

export const HERO_BANNER_IMAGE = "/src/assets/images/home_hero_resort_1797124554470.jpg";

export const HOME_CHIPS: HomeChipCategory[] = ["Hotels", "Motel", "Guesthouse", "Resort"];

export const FEATURED_DETAIL_ID = "kalani-guesthouse-tahaa";

export const LISTINGS: Listing[] = [
  {
    id: "kalani-guesthouse-tahaa",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 440,
    originalPrice: 500,
    rating: "4.99",
    reviewCount: 337,
    category: "Hotels",
    title: "Kalani's guesthouse TAHAA",
    subtitle: "Entire home in Gangneung-si, South Korea",
    shortName: "STAY 2572",
    imageSrc: IMG_YOSEMITE_INTERIOR,
    bookingImageSrc: "/assets/figma/booking-stay-2572.png",
    bedroomImages: ["/assets/figma/detail-bedroom-1.png", "/assets/figma/detail-bedroom-2.png"],
    gallery: [
      "/assets/figma/detail-photo-1.png",
      "/assets/figma/detail-photo-2.png",
      "/assets/figma/detail-photo-3.png",
      "/assets/figma/detail-photo-4.png",
      "/src/assets/images/detail_photo_5_santa_1797124552863.jpg",
    ],
    host: {
      name: "Jun-gu",
      yearsHosting: 6,
      superhost: true,
      avatarSrc: "/assets/figma/detail-host-avatar.png",
    },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2023-02-06",
    checkOutDefault: "2023-02-11",
    longStayDiscount: 300,
    cleaningFee: 200,
    serviceFee: 0,
    description:
      "Inbyulgram | @stay_2572\nThis is 'stay 2572', located on the way to Anmok Coffee Street. We will try to provide a complete 'rest' for our guests.\n\nStay 2572 provides a 40-pyeong space used by the host as a private house. (This is for 4 people)",
    highlights: [
      {
        title: "Top 10% of homes",
        detail: "This home is highly ranked based on ratings, reviews and reliability.",
      },
      {
        title: "Near Anmok Beach",
        detail: "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.",
      },
      {
        title: "Roomy home with a full kitchen",
        detail: "A roomy private home with a full kitchen gives your group space to cook and settle in.",
      },
      {
        title: "Guests praise the cleanliness",
        detail: "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.",
      },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "yosemite-pine-cabin-2",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    originalPrice: 340,
    rating: "4.91",
    reviewCount: 128,
    category: "Hotels",
    title: "Yosemite A-Frame Pine Cabin",
    subtitle: "Entire cabin in Groveland, California",
    shortName: "YOSEMITE PINE",
    imageSrc: IMG_YOSEMITE_CABIN,
    gallery: [IMG_YOSEMITE_CABIN, IMG_YOSEMITE_INTERIOR, IMG_LAKEFRONT, IMG_TINY_FARM, IMG_COASTAL],
    host: { name: "Elena Vance", yearsHosting: 5, superhost: true },
    capacity: { guests: 6, bedrooms: 3, beds: 3, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 85,
    serviceFee: 0,
    description:
      "Tucked beneath towering sugar pines twenty minutes from Yosemite's Big Oak Flat entrance, this cedar A-frame pairs floor-to-ceiling woodland glass with a river-stone hearth.",
    highlights: [
      { title: "Top 10% of homes", detail: "Highly ranked based on ratings, reviews and reliability." },
      { title: "Near Yosemite Valley", detail: "Scenic 20-minute drive to the Big Oak Flat entrance." },
      { title: "Roomy home with a full kitchen", detail: "Full chef's kitchen and stone dining table for six." },
      { title: "Guests praise the cleanliness", detail: "Spotless rooms and thoughtful upkeep throughout." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "sonoma-tiny-farm",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 94,
    category: "Guesthouse",
    title: "tiny house, tiny farm",
    subtitle: "Guesthouse in Sonoma Valley",
    shortName: "TINY FARM",
    imageSrc: IMG_TINY_FARM,
    gallery: [IMG_TINY_FARM, IMG_YOSEMITE_INTERIOR, IMG_YOSEMITE_CABIN, IMG_DESERT, IMG_COASTAL],
    host: { name: "Marcus & Claire", yearsHosting: 4, superhost: true },
    capacity: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 55,
    serviceFee: 0,
    description:
      "Set on four quiet acres of organic lavender rows and heritage olive trees, opening directly onto a sunlit redwood deck.",
    highlights: [
      { title: "Top 10% of homes", detail: "Highly ranked by recent farmstead guests." },
      { title: "Private olive grove", detail: "Walk quiet vineyard trails right outside your porch." },
      { title: "Roomy tiny retreat", detail: "Queen organic linen bed and sunlit kitchenette." },
      { title: "Guests praise the cleanliness", detail: "Spotless minimalist interior." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "tahoe-lakefront-pavilion",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 162,
    category: "Resort",
    title: "Emerald Bay Timber Pavilion",
    subtitle: "Lakefront villa in South Lake Tahoe",
    shortName: "EMERALD BAY",
    imageSrc: IMG_LAKEFRONT,
    gallery: [IMG_LAKEFRONT, IMG_YOSEMITE_INTERIOR, IMG_YOSEMITE_CABIN, IMG_COASTAL, IMG_TINY_FARM],
    host: { name: "Daniel Park", yearsHosting: 7, superhost: true },
    capacity: { guests: 8, bedrooms: 4, beds: 5, baths: 3 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 120,
    serviceFee: 0,
    description:
      "Lakeside timber lodge featuring a private cedar dock, two tandem kayaks, and an outdoor stone hearth overlooking alpine peaks.",
    highlights: [
      { title: "Private cedar dock", detail: "Direct turquoise water access with kayaks included." },
      { title: "Mountain panorama", detail: "Unobstructed eastern sunrise views." },
      { title: "Roomy home with a full kitchen", detail: "Built for memorable group stays." },
      { title: "Guests praise the cleanliness", detail: "Maintained to hotel standards." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "big-sur-cliff-retreat",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 76,
    category: "Resort",
    title: "Pacific Coastal Cliff Sanctuary",
    subtitle: "Architectural retreat in Big Sur",
    shortName: "BIG SUR CLIFF",
    imageSrc: IMG_COASTAL,
    gallery: [IMG_COASTAL, IMG_YOSEMITE_INTERIOR, IMG_DESERT, IMG_LAKEFRONT, IMG_YOSEMITE_CABIN],
    host: { name: "Sora Takahashi", yearsHosting: 5, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 110,
    serviceFee: 0,
    description:
      "Cantilevered above the Pacific surf, this glass and warm concrete sanctuary frames uninterrupted ocean horizon views.",
    highlights: [
      { title: "180-degree ocean views", detail: "Floor-to-ceiling low-iron glass terrace." },
      { title: "Quiet coastal drive", detail: "Surrounded by coastal redwoods and sage." },
      { title: "Gourmet kitchen", detail: "Equipped for home dining at sunset." },
      { title: "Guests praise the cleanliness", detail: "Pristine minimalist interiors." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "joshua-tree-adobe",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 112,
    category: "Motel",
    title: "Terracotta Desert Courtyard Stay",
    subtitle: "Desert adobe near Joshua Tree",
    shortName: "DESERT ADOBE",
    imageSrc: IMG_DESERT,
    gallery: [IMG_DESERT, IMG_COASTAL, IMG_YOSEMITE_INTERIOR, IMG_TINY_FARM, IMG_LAKEFRONT],
    host: { name: "Nadia Al-Mansoor", yearsHosting: 4, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 90,
    serviceFee: 0,
    description:
      "Sculpted earth-tone plaster walls wrap around a private courtyard plunge pool and granite boulder garden.",
    highlights: [
      { title: "Heated plunge pool", detail: "Saltwater courtyard pool beneath twilight skies." },
      { title: "Dark-sky stargazing", detail: "Zero light pollution with patio lounge." },
      { title: "Full kitchen", detail: "Stocked for desert weekends." },
      { title: "Guests praise the cleanliness", detail: "Consistently rated 5 stars for upkeep." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "seoul-hanok-suite-7",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 89,
    category: "Hotels",
    title: "Anmok Cedar Suite",
    subtitle: "Boutique stay in Gangneung-si",
    shortName: "ANMOK SUITE",
    imageSrc: IMG_YOSEMITE_INTERIOR,
    gallery: [IMG_YOSEMITE_INTERIOR, IMG_YOSEMITE_CABIN, IMG_TINY_FARM, IMG_LAKEFRONT, IMG_DESERT],
    host: { name: "Jun-gu", yearsHosting: 6, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 80,
    serviceFee: 0,
    description: "Warm timber joinery and sunlit dining spaces steps from the coast.",
    highlights: [
      { title: "Top 10% of homes", detail: "Highly ranked by verified travelers." },
      { title: "Walk to coffee street", detail: "8-minute stroll to seaside cafés." },
      { title: "Full kitchen", detail: "Roomy private home." },
      { title: "Clean & quiet", detail: "Spotless upkeep." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "seoul-pine-house-8",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 74,
    category: "Hotels",
    title: "Pine Ridge Residence",
    subtitle: "Entire home in Yosemite corridor",
    shortName: "PINE RIDGE",
    imageSrc: IMG_YOSEMITE_CABIN,
    gallery: [IMG_YOSEMITE_CABIN, IMG_YOSEMITE_INTERIOR, IMG_LAKEFRONT, IMG_TINY_FARM, IMG_COASTAL],
    host: { name: "Elena Vance", yearsHosting: 5, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 80,
    serviceFee: 0,
    description: "Peaceful timber cabin with sunlit decks and pine forest views.",
    highlights: [
      { title: "Top 10% of homes", detail: "Consistently 5-star rated." },
      { title: "Forest trail access", detail: "Minutes from scenic overlooks." },
      { title: "Full kitchen", detail: "Ready for extended stays." },
      { title: "Spotless interior", detail: "Thoughtful daily upkeep." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "motel-olive-9",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 64,
    category: "Motel",
    title: "Meadow Motor Lodge",
    subtitle: "Refreshed boutique motel suite",
    shortName: "MEADOW LODGE",
    imageSrc: IMG_TINY_FARM,
    gallery: [IMG_TINY_FARM, IMG_DESERT, IMG_YOSEMITE_INTERIOR, IMG_COASTAL, IMG_LAKEFRONT],
    host: { name: "Clara Ortiz", yearsHosting: 4, superhost: true },
    capacity: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 60,
    serviceFee: 0,
    description: "Minimalist boutique lodge opening to misty hillside meadows.",
    highlights: [
      { title: "Self check-in", detail: "Arrive anytime with keyless entry." },
      { title: "Morning meadow views", detail: "Private timber porch." },
      { title: "Coffee bar", detail: "Artisanal pour-over setup." },
      { title: "Clean & serene", detail: "Organic cotton bedding." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "guesthouse-bay-10",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 102,
    category: "Guesthouse",
    title: "Harbor Timber Guesthouse",
    subtitle: "Private lakefront guesthouse",
    shortName: "HARBOR HOUSE",
    imageSrc: IMG_LAKEFRONT,
    gallery: [IMG_LAKEFRONT, IMG_YOSEMITE_CABIN, IMG_YOSEMITE_INTERIOR, IMG_COASTAL, IMG_TINY_FARM],
    host: { name: "Maya Chen", yearsHosting: 6, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 90,
    serviceFee: 0,
    description: "Quiet timber guesthouse perched beside calm turquoise alpine water.",
    highlights: [
      { title: "Shoreline dock", detail: "Morning coffee right over the water." },
      { title: "Quiet retreat", detail: "Tucked away from busy roads." },
      { title: "Full kitchen", detail: "Equipped for effortless cooking." },
      { title: "Spotless stay", detail: "Loved by returning guests." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "resort-bluff-11",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 91,
    category: "Resort",
    title: "Cypress Bluff Glass Villa",
    subtitle: "Oceanfront resort residence",
    shortName: "CYPRESS BLUFF",
    imageSrc: IMG_COASTAL,
    gallery: [IMG_COASTAL, IMG_TINY_FARM, IMG_YOSEMITE_INTERIOR, IMG_LAKEFRONT, IMG_DESERT],
    host: { name: "Hannah Lin", yearsHosting: 8, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 95,
    serviceFee: 0,
    description: "Glass-walled coastal villa overlooking sunset cliffs and ocean coves.",
    highlights: [
      { title: "Ocean terrace", detail: "Sunlit cedar seating over the surf." },
      { title: "Architectural design", detail: "Clean concrete & timber joinery." },
      { title: "Chef's kitchen", detail: "High-end appliances." },
      { title: "Experienced Superhost", detail: "8 years of hospitality." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
  {
    id: "guesthouse-desert-12",
    location: "Groveland, California",
    park: "Yosemite National Park",
    dates: "Oct 23 - 28",
    pricePerNight: 289,
    rating: "4.91",
    reviewCount: 68,
    category: "Guesthouse",
    title: "Boulder Sanctuary Guesthouse",
    subtitle: "Warm plaster courtyard guesthouse",
    shortName: "BOULDER STAY",
    imageSrc: IMG_DESERT,
    gallery: [IMG_DESERT, IMG_YOSEMITE_INTERIOR, IMG_COASTAL, IMG_TINY_FARM, IMG_LAKEFRONT],
    host: { name: "Theo Brooks", yearsHosting: 5, superhost: true },
    capacity: { guests: 4, bedrooms: 2, beds: 2, baths: 2 },
    checkInDefault: "2027-01-22",
    checkOutDefault: "2027-01-24",
    longStayDiscount: 0,
    cleaningFee: 85,
    serviceFee: 0,
    description: "Minimalist courtyard guesthouse with calm plunge pool and golden twilight vistas.",
    highlights: [
      { title: "Courtyard pool", detail: "Heated year-round for evening swims." },
      { title: "Private trail", detail: "Direct walks into native desert terrain." },
      { title: "Full kitchen", detail: "Everything needed for a relaxing stay." },
      { title: "Spotless upkeep", detail: "Top-rated cleanliness." },
    ],
    cancellationPolicy: "Cancel before 21 January for a full refund.",
  },
];

export interface ReservationRecord {
  reservationCode: string;
  listingId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  paymentPlan: "now" | "later" | "klarna";
  paymentMethod: string;
  status: "CONFIRMED" | "CANCELED";
  createdAt: string;
}

export const INITIAL_RESERVATION: ReservationRecord = {
  reservationCode: "HMQ9K2LP4R",
  listingId: "kalani-guesthouse-tahaa",
  checkIn: "2027-01-22",
  checkOut: "2027-01-24",
  guests: 1,
  paymentPlan: "now",
  paymentMethod: "Visa ending in 4242",
  status: "CONFIRMED",
  createdAt: "12 Dec 2026",
};

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 2;
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

export function formatBookingDates(checkIn: string, checkOut: string): string {
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "22–24 Jan 2027";
  const m1 = start.toLocaleString("en-GB", { month: "short" });
  const m2 = end.toLocaleString("en-GB", { month: "short" });
  if (m1 === m2 && start.getFullYear() === end.getFullYear()) {
    return `${start.getDate()}–${end.getDate()} ${m1} ${start.getFullYear()}`;
  }
  return `${start.getDate()} ${m1} – ${end.getDate()} ${m2} ${end.getFullYear()}`;
}
