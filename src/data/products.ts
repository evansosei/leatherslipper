import { Product, ProductCategory } from "../types";

import wovenLeatherSlidesImg from "../assets/images/woven_leather_slides_1787125729474.jpg";
import goldHorsebitSlidesImg from "../assets/images/gold_horsebit_slides_1787125753109.jpg";
import gladiatorSandalsImg from "../assets/images/gladiator_sandals_1787125772695.jpg";
import luxuryCrossSlidesImg from "../assets/images/luxury_cross_slides_1787125789736.jpg";
import scandalsWhiteImg from "../assets/images/scandals_white_1787125860362.jpg";
import valentinoLuxeImg from "../assets/images/valentino_luxe_1787125885048.jpg";
import sovereignTanImg from "../assets/images/sovereign_tan_1787125902294.jpg";
import onyxBlackImg from "../assets/images/onyx_black_1787125913377.jpg";

export const CATEGORIES: { id: ProductCategory; name: string; description: string; image: string; count: number }[] = [
  {
    id: "mens",
    name: "Men's Slippers",
    description: "Rugged durability meets timeless Ghanaian swagger and all-day comfort.",
    image: wovenLeatherSlidesImg,
    count: 6
  },
  {
    id: "womens",
    name: "Women's Slippers",
    description: "Chic silhouettes, handcrafted braided straps, and effortless elegance.",
    image: scandalsWhiteImg,
    count: 5
  },
  {
    id: "casual",
    name: "Casual Slides",
    description: "Easy slip-ons built for campus walks, errands, and weekend downtime.",
    image: luxuryCrossSlidesImg,
    count: 8
  },
  {
    id: "premium",
    name: "Premium Collection",
    description: "Genuine full-grain leather, gold hardware accents, and tailored stitching.",
    image: goldHorsebitSlidesImg,
    count: 4
  },
  {
    id: "beach",
    name: "Beach & Resort",
    description: "Water-resistant, quick-dry, anti-slip footwear for coastal getaways.",
    image: sovereignTanImg,
    count: 4
  },
  {
    id: "everyday",
    name: "Everyday Comfort",
    description: "Ergonomic arch support and shock-absorbing soles for daily Ghanaian life.",
    image: onyxBlackImg,
    count: 7
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "osei-001",
    name: "The Golden Cross Woven Slides",
    tagline: "Handcrafted woven leather cross-strap slide with polished gold sword crest.",
    description: "An authentic masterpiece of Ghanaian artisanal footwear. Crafted with interlocking hand-woven dark brown cowhide straps, a cushioned tan leather footbed, and a signature gold metal sword emblem. Built to withstand tropical climates with an anti-slip grooved rubber base.",
    category: "premium",
    categoryName: "Premium Collection",
    price: 199.99,
    originalPrice: 249.99,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 46,
    image: wovenLeatherSlidesImg,
    galleryImages: [
      wovenLeatherSlidesImg,
      sovereignTanImg,
      onyxBlackImg
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: "Rich Cognac Brown", hex: "#6b3a19", bgClass: "bg-amber-900" },
      { name: "Tuxedo Black", hex: "#171717", bgClass: "bg-black" },
      { name: "Tan Ochre", hex: "#b45309", bgClass: "bg-amber-700" }
    ],
    featured: true,
    isBestSeller: true,
    stock: 22,
    materials: ["100% Genuine Full-Grain Woven Leather", "Molded anatomical footbed", "Reinforced traction outsole", "Solid gold-plated brass emblem"],
    careInstructions: ["Condition with natural beeswax or leather balm", "Avoid prolonged soaking in water", "Store in cool, dry place"],
    reviews: [
      {
        id: "r1",
        userName: "Kwame Asante",
        userLocation: "East Legon, Accra",
        rating: 5,
        date: "2 days ago",
        comment: "The woven leather work is simply pristine. Fits true to size and the gold sword emblem gives it a regal touch!",
        verifiedPurchase: true,
        helpfulCount: 18
      },
      {
        id: "r2",
        userName: "Nana Yaw Osei",
        userLocation: "Kumasi, Ashanti",
        rating: 5,
        date: "1 week ago",
        comment: "Solid weight, pure genuine leather, fast delivery to Kumasi in under 24 hours. Highly recommended.",
        verifiedPurchase: true,
        helpfulCount: 12
      }
    ]
  },
  {
    id: "osei-002",
    name: "The Royale Horsebit Mules",
    tagline: "Executive black leather mule slide with polished gold horsebit hardware.",
    description: "Designed for the modern Ghanaian gentleman. Supple matte black calfskin leather cut in a sleek slip-on mule silhouette, accented by an iconic gold metal horsebit bar on an ultra-comfortable neutral textured insole.",
    category: "premium",
    categoryName: "Premium Collection",
    price: 229.99,
    originalPrice: 279.99,
    discountPercent: 18,
    rating: 4.9,
    reviewCount: 39,
    image: goldHorsebitSlidesImg,
    galleryImages: [
      goldHorsebitSlidesImg,
      valentinoLuxeImg,
      onyxBlackImg
    ],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: "Obsidian Black", hex: "#0a0a0a", bgClass: "bg-black" },
      { name: "Espresso Brown", hex: "#451a03", bgClass: "bg-amber-950" }
    ],
    featured: true,
    isBestSeller: true,
    stock: 16,
    materials: ["Premium Italian-grade calfskin leather", "Cushioned linen-blend footbed", "Polished electroplated gold hardware", "Non-marking rubber tread"],
    careInstructions: ["Buff with soft microfiber cloth", "Use neutral leather cream", "Do not expose to high heat"],
    reviews: [
      {
        id: "r3",
        userName: "Dr. Kojo Boateng",
        userLocation: "Airport Residential, Accra",
        rating: 5,
        date: "3 days ago",
        comment: "Wore these to Sunday service with a crisp white kaftan and turned heads. Outstanding comfort.",
        verifiedPurchase: true,
        helpfulCount: 21
      }
    ]
  },
  {
    id: "osei-003",
    name: "The Asante Braided Toe-Ring Sandals",
    tagline: "Handcrafted white genuine leather flat sandals with braided arch strap.",
    description: "Pure grace and effortless comfort for women. Handcrafted from smooth white full-grain leather featuring an intricate hand-braided crossover arch band, an ergonomic toe-ring loop, and an amber-tan perimeter-stitched sole.",
    category: "womens",
    categoryName: "Women's Slippers",
    price: 159.99,
    originalPrice: 199.99,
    discountPercent: 20,
    rating: 4.8,
    reviewCount: 52,
    image: scandalsWhiteImg,
    galleryImages: [
      scandalsWhiteImg,
      sovereignTanImg,
      luxuryCrossSlidesImg
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    colors: [
      { name: "Ivory White", hex: "#f8fafc", bgClass: "bg-stone-100" },
      { name: "Tan Nude", hex: "#d97706", bgClass: "bg-amber-600" },
      { name: "Ebony Black", hex: "#1c1917", bgClass: "bg-stone-900" }
    ],
    featured: true,
    isBestSeller: true,
    stock: 28,
    materials: ["100% Genuine Hand-Cut Cowhide Leather", "Perimeter-stitched tan insole", "Flexible anti-slip sole"],
    careInstructions: ["Wipe clean with a lightly damp cloth", "Apply leather protector spray", "Air dry in shade"],
    reviews: [
      {
        id: "r4",
        userName: "Efua Mensah",
        userLocation: "Cantonments, Accra",
        rating: 5,
        date: "4 days ago",
        comment: "My favorite sandals right now! The toe ring is super soft and doesn't rub. Absolutely in love with the white leather.",
        verifiedPurchase: true,
        helpfulCount: 15
      },
      {
        id: "r5",
        userName: "Abena Serwaa",
        userLocation: "Tema, Greater Accra",
        rating: 5,
        date: "1 week ago",
        comment: "Matches with all my summer dresses and traditional kente outfits. 10/10 quality!",
        verifiedPurchase: true,
        helpfulCount: 9
      }
    ]
  },
  {
    id: "osei-004",
    name: "The Sovereign 'H' Cross-Strap Slides",
    tagline: "Cognac tan and slate crossover slides with iconic gold 'H' hardware.",
    description: "A timeless blend of European haute couture and Ghanaian craftsmanship. Wide crossover leather straps in rich cognac tan and warm grey taupe, crowned by a high-polish gold 'H' emblem over a shock-absorbing comfort footbed.",
    category: "casual",
    categoryName: "Casual Slides",
    price: 189.99,
    originalPrice: 239.99,
    discountPercent: 21,
    rating: 4.9,
    reviewCount: 34,
    image: sovereignTanImg,
    galleryImages: [
      sovereignTanImg,
      wovenLeatherSlidesImg,
      valentinoLuxeImg
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: "Cognac Tan", hex: "#b45309", bgClass: "bg-amber-700" },
      { name: "Stone Taupe", hex: "#78716c", bgClass: "bg-stone-500" },
      { name: "Midnight Black", hex: "#0c0a09", bgClass: "bg-stone-950" }
    ],
    featured: true,
    isBestSeller: false,
    stock: 19,
    materials: ["Supple full-grain calfskin", "Gold-finished metal buckle", "High-resilience foam midsole", "Grooved non-slip rubber base"],
    careInstructions: ["Use leather conditioner balm", "Clean buckle with dry cloth", "Store in original box"],
    reviews: [
      {
        id: "r6",
        userName: "Kofi Owusu",
        userLocation: "Dzorwulu, Accra",
        rating: 5,
        date: "5 days ago",
        comment: "Extremely comfortable and stylish. Everyone asks where I bought them!",
        verifiedPurchase: true,
        helpfulCount: 14
      }
    ]
  },
  {
    id: "osei-005",
    name: "The Emerald Medallion Slides",
    tagline: "Forest green cross-strap leather slides with gold circular medallion crest.",
    description: "Bold, luxurious, and distinct. Striking deep emerald green leather cross straps accented with an ornate gold circular medallion crest. Built on an all-black contoured footbed with non-slip grip for casual outings and parties.",
    category: "casual",
    categoryName: "Casual Slides",
    price: 189.99,
    originalPrice: 229.99,
    discountPercent: 17,
    rating: 4.8,
    reviewCount: 29,
    image: luxuryCrossSlidesImg,
    galleryImages: [
      luxuryCrossSlidesImg,
      sovereignTanImg,
      onyxBlackImg
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: "Emerald Green", hex: "#15803d", bgClass: "bg-emerald-700" },
      { name: "Royal Navy", hex: "#1e3a8a", bgClass: "bg-blue-900" },
      { name: "Burgundy Wine", hex: "#881337", bgClass: "bg-rose-950" }
    ],
    featured: true,
    isBestSeller: false,
    stock: 15,
    materials: ["Tanned top-grain emerald leather", "Gold-plated engraved medallion", "Ergonomic EVA arch support core", "Durable grip outsole"],
    careInstructions: ["Wipe with damp cloth", "Apply green or neutral shoe cream", "Do not machine wash"],
    reviews: [
      {
        id: "r7",
        userName: "Yaw Frimpong",
        userLocation: "Cape Coast, Central Region",
        rating: 5,
        date: "1 week ago",
        comment: "The green and gold contrast is gorgeous. Quality leather through and through.",
        verifiedPurchase: true,
        helpfulCount: 8
      }
    ]
  },
  {
    id: "osei-006",
    name: "The Osei Heritage Gladiator Sandals",
    tagline: "Handcrafted black leather multi-strap sandals with buckle backstrap.",
    description: "A testament to Ghanaian leather mastery. Genuine matte black leather straps anchored by sturdy brass rivets, an adjustable buckle heel strap for all-day lockdown, and heavy-duty contrast perimeter stitching.",
    category: "mens",
    categoryName: "Men's Slippers",
    price: 219.99,
    originalPrice: 269.99,
    discountPercent: 19,
    rating: 4.9,
    reviewCount: 41,
    image: gladiatorSandalsImg,
    galleryImages: [
      gladiatorSandalsImg,
      scandalsWhiteImg,
      onyxBlackImg
    ],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: "Charcoal Black", hex: "#18181b", bgClass: "bg-zinc-900" },
      { name: "Vintage Saddle Brown", hex: "#78350f", bgClass: "bg-amber-900" }
    ],
    featured: false,
    isBestSeller: true,
    stock: 20,
    materials: ["Heavy-duty cowhide leather", "Brass buckle and eyelets", "Contrast welt hand-stitching", "Tire-tread vulcanized rubber sole"],
    careInstructions: ["Oil leather every few months", "Brush dirt with horsehair brush", "Avoid chemical detergents"],
    reviews: [
      {
        id: "r8",
        userName: "Emmanuel Tetteh",
        userLocation: "Takoradi, Western Region",
        rating: 5,
        date: "6 days ago",
        comment: "You can walk miles in these and feel zero foot pain. Extremely sturdy build.",
        verifiedPurchase: true,
        helpfulCount: 16
      }
    ]
  },
  {
    id: "osei-007",
    name: "The Ashanti Crest Toe-Ring Sandals",
    tagline: "Rich mahogany brown leather sandals with engraved 'DF' crest plaque.",
    description: "Inspired by royal Ashanti regalia. Deep mahogany brown hand-burnished leather with an ergonomic toe-ring loop, an engraved silver 'DF' metallic crest on the upper strap, and a supportive arch cradle.",
    category: "mens",
    categoryName: "Men's Slippers",
    price: 209.99,
    originalPrice: 259.99,
    discountPercent: 19,
    rating: 4.8,
    reviewCount: 27,
    image: gladiatorSandalsImg,
    galleryImages: [
      gladiatorSandalsImg,
      wovenLeatherSlidesImg,
      sovereignTanImg
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    colors: [
      { name: "Mahogany Brown", hex: "#451a03", bgClass: "bg-amber-950" },
      { name: "Classic Black", hex: "#09090b", bgClass: "bg-zinc-950" }
    ],
    featured: false,
    isBestSeller: false,
    stock: 14,
    materials: ["Hand-burnished vegetable-tanned leather", "Engraved stainless steel plaque", "Molded comfort midsole"],
    careInstructions: ["Polish with dark brown shoe cream", "Store away from moisture"],
    reviews: [
      {
        id: "r9",
        userName: "Prince Baah",
        userLocation: "Sunyani, Bono Region",
        rating: 5,
        date: "1 week ago",
        comment: "The mahogany tone is deep and rich. High quality craftsmanship made right here in Ghana.",
        verifiedPurchase: true,
        helpfulCount: 7
      }
    ]
  },
  {
    id: "osei-008",
    name: "The Valentino V-Hardware Luxe Slides",
    tagline: "Matte black calfskin leather slide with polished gold V-emblem hardware.",
    description: "The pinnacle of black-tie casual footwear. Smooth black calfskin single wide strap highlighted by an iconic bold gold V-logo metal hardware. Presented in a custom collector's red dustbox.",
    category: "premium",
    categoryName: "Premium Collection",
    price: 239.99,
    originalPrice: 289.99,
    discountPercent: 17,
    rating: 5.0,
    reviewCount: 31,
    image: valentinoLuxeImg,
    galleryImages: [
      valentinoLuxeImg,
      goldHorsebitSlidesImg,
      onyxBlackImg
    ],
    sizes: [40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: "Matte Pitch Black", hex: "#0a0a0a", bgClass: "bg-black" },
      { name: "Crimson Red Strap", hex: "#991b1b", bgClass: "bg-red-800" }
    ],
    featured: true,
    isBestSeller: true,
    stock: 12,
    materials: ["Full-grain Italian calfskin", "Heavy cast gold-tone V-metal buckle", "Soft cushioned footbed", "Non-slip rubber sole"],
    careInstructions: ["Wipe clean with dry lint-free cloth", "Use premium leather conditioner", "Store inside dustbag"],
    reviews: [
      {
        id: "r10",
        userName: "Bernard Mensah",
        userLocation: "Labone, Accra",
        rating: 5,
        date: "2 days ago",
        comment: "Unbelievable luxury feel. The gold V hardware has real weight to it and looks stunning in person.",
        verifiedPurchase: true,
        helpfulCount: 22
      }
    ]
  },
  {
    id: "osei-009",
    name: "The Safari Multi-Strap Toe-Loop Sandals",
    tagline: "White genuine leather multi-band gladiator sandals for effortless styling.",
    description: "Lightweight, breathable, and chic. Triple hand-cut white leather straps with a secure toe loop and dual-side studs, stitched onto a warm tan leather footbed. Perfect for everyday wear, beach outings, and sunny strolls.",
    category: "womens",
    categoryName: "Women's Slippers",
    price: 169.99,
    originalPrice: 209.99,
    discountPercent: 19,
    rating: 4.7,
    reviewCount: 36,
    image: scandalsWhiteImg,
    galleryImages: [
      scandalsWhiteImg,
      luxuryCrossSlidesImg,
      sovereignTanImg
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42],
    colors: [
      { name: "Pure Snow White", hex: "#ffffff", bgClass: "bg-white" },
      { name: "Caramel Brown", hex: "#92400e", bgClass: "bg-amber-800" }
    ],
    featured: false,
    isBestSeller: false,
    stock: 24,
    materials: ["Genuine full-grain white leather", "Silver stud rivets", "Flexible anti-slip sole"],
    careInstructions: ["Clean with damp cloth and mild soap", "Air dry naturally"],
    reviews: [
      {
        id: "r11",
        userName: "Akosua Donkor",
        userLocation: "Legon Campus, Accra",
        rating: 5,
        date: "3 days ago",
        comment: "Very comfy for walking across campus all day. The white stays clean and looks crisp.",
        verifiedPurchase: true,
        helpfulCount: 11
      }
    ]
  },
  {
    id: "osei-010",
    name: "The Accra Comfort Two-Tone Slides",
    tagline: "Grey and charcoal criss-cross comfort slides with cushioned dual sole.",
    description: "Engineered for maximum daily comfort in the city. Features two-tone charcoal and slate textured criss-cross straps, wrapped over a dual-density shock-absorbing midsole designed for all-day walking.",
    category: "everyday",
    categoryName: "Everyday Comfort",
    price: 149.99,
    originalPrice: 189.99,
    discountPercent: 21,
    rating: 4.8,
    reviewCount: 44,
    image: onyxBlackImg,
    galleryImages: [
      onyxBlackImg,
      wovenLeatherSlidesImg,
      sovereignTanImg
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45],
    colors: [
      { name: "Slate Grey & Charcoal", hex: "#334155", bgClass: "bg-slate-700" },
      { name: "All Black", hex: "#0f172a", bgClass: "bg-slate-900" }
    ],
    featured: false,
    isBestSeller: true,
    stock: 30,
    materials: ["Breathable synthetic leather & high-tensile fabric", "Dual-density EVA foam midsole", "Grooved anti-slip traction sole"],
    careInstructions: ["Wash with cold water and mild detergent", "Air dry in shade"],
    reviews: [
      {
        id: "r12",
        userName: "Samuel Adjei",
        userLocation: "Madina, Accra",
        rating: 5,
        date: "1 week ago",
        comment: "Best daily slippers I have ever owned. Arch support is top tier.",
        verifiedPurchase: true,
        helpfulCount: 13
      }
    ]
  },
  {
    id: "osei-011",
    name: "The Onyx Cross Minimalist Slides",
    tagline: "All-black criss-cross matte leather slides with subtle gold emblem.",
    description: "Understated elegance at its finest. All-black smooth matte leather crossover straps accented with a subtle gold cross pin, resting on an ultra-soft molded footbed tailored for daily casual luxury.",
    category: "everyday",
    categoryName: "Everyday Comfort",
    price: 159.99,
    originalPrice: 199.99,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 38,
    image: onyxBlackImg,
    galleryImages: [
      onyxBlackImg,
      wovenLeatherSlidesImg,
      goldHorsebitSlidesImg
    ],
    sizes: [39, 40, 41, 42, 43, 44, 45, 46],
    colors: [
      { name: "Midnight Onyx", hex: "#000000", bgClass: "bg-black" },
      { name: "Deep Charcoal", hex: "#27272a", bgClass: "bg-zinc-800" }
    ],
    featured: true,
    isBestSeller: true,
    stock: 25,
    materials: ["Soft matte genuine cowhide", "Subtle gold brass crest accent", "Molded footbed", "Anti-skid rubber base"],
    careInstructions: ["Wipe clean with a damp microfiber cloth", "Condition every few months"],
    reviews: [
      {
        id: "r13",
        userName: "Kelvin Ansah",
        userLocation: "Kasoa, Central Region",
        rating: 5,
        date: "4 days ago",
        comment: "Simple, clean, and goes with everything from shorts to jeans to traditional wear.",
        verifiedPurchase: true,
        helpfulCount: 17
      }
    ]
  }
];

export const GHANA_REGIONS = [
  "Greater Accra",
  "Ashanti Region",
  "Central Region",
  "Western Region",
  "Eastern Region",
  "Volta Region",
  "Northern Region",
  "Upper East Region",
  "Upper West Region",
  "Bono Region",
  "Bono East Region",
  "Ahafo Region",
  "Oti Region",
  "Savannah Region",
  "North East Region",
  "Western North Region"
];

export const POPULAR_CITIES = [
  "Accra",
  "Kumasi",
  "Tema",
  "Takoradi",
  "Cape Coast",
  "Tamale",
  "Sunyani",
  "Koforidua",
  "Ho",
  "Techiman"
];

