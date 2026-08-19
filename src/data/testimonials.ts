export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  productName: string;
  verified: boolean;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Nana Kwame Frimpong",
    location: "East Legon, Accra",
    quote: "Very comfortable and exactly as shown in the pictures. The grip and cushioned sole make walking around my neighborhood an absolute joy.",
    rating: 5,
    productName: "Premium Leather Slides",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t2",
    name: "Efua Mensah",
    location: "Danyame, Kumasi",
    quote: "The quality is excellent for the price. I will definitely order again. The craftsmanship beats imported luxury brands I used to buy.",
    rating: 5,
    productName: "Luxury Casual Slippers",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t3",
    name: "Kwabena Osei-Tutu",
    location: "Takoradi, Western",
    quote: "Ordered on Tuesday, arrived on Thursday in Takoradi via express dispatch. The packaging was top-notch with a dedicated dust bag!",
    rating: 5,
    productName: "Urban Comfort Slides",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t4",
    name: "Akosua Serwaa",
    location: "Airport Hills, Accra",
    quote: "The Cloudfoam slides changed my recovery after long shifts. Highly recommend to everyone looking for genuine all-day comfort.",
    rating: 5,
    productName: "Cloudfoam Pillow Slides",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  }
];

export const FAQS = [
  {
    question: "How long does nationwide delivery take across Ghana?",
    answer: "Deliveries within Greater Accra take 24–48 hours. Orders to Kumasi, Takoradi, Cape Coast, and other regional capitals take 2–3 business days. We use reliable dispatch riders and VIP/OA courier services."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all Ghanaian Mobile Money networks (MTN MoMo, Telecel Cash, AT Money), Visa/Mastercard debit cards, and Cash on Delivery for deliveries in select areas within Accra and Kumasi."
  },
  {
    question: "What if the size doesn't fit me?",
    answer: "No problem! We offer hassle-free size exchanges within 7 days of delivery, provided the footwear is unworn, in original condition, and has its tags intact."
  },
  {
    question: "Are your slippers made of real leather?",
    answer: "Yes! Our Premium Collection features 100% genuine full-grain leather, handcrafted with reinforced stitching, while our Casual and Beach lines use high-grade water-repellent performance EVA and polymers."
  },
  {
    question: "How do I choose the right size?",
    answer: "Our sizes follow standard European sizing (EU 39 to 45). If you have wider feet or a high instep, we recommend sizing up one size, or choosing models with adjustable straps like the Gold Coast Double-Buckle Slides."
  }
];
