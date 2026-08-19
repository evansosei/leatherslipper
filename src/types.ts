export type ProductCategory = 
  | "all"
  | "mens"
  | "womens"
  | "casual"
  | "premium"
  | "beach"
  | "everyday";

export interface Review {
  id: string;
  userName: string;
  userLocation: string;
  rating: number;
  date: string;
  comment: string;
  verifiedPurchase: boolean;
  avatarUrl?: string;
  helpfulCount?: number;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  categoryName: string;
  price: number; // in GH₵
  originalPrice?: number; // in GH₵
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  image: string;
  galleryImages: string[];
  sizes: number[]; // e.g. [39, 40, 41, 42, 43, 44, 45]
  colors: {
    name: string;
    hex: string;
    bgClass: string;
  }[];
  featured: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  materials: string[];
  careInstructions: string[];
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  selectedSize: number;
  selectedColor: string;
  quantity: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: number;
}

export interface FilterState {
  category: ProductCategory;
  priceRange: "all" | "under-150" | "150-200" | "200-250" | "above-250";
  sortBy: "featured" | "newest" | "price-asc" | "price-desc" | "rating";
  searchQuery: string;
}

export interface CheckoutForm {
  fullName: string;
  phoneNumber: string;
  email: string;
  deliveryAddress: string;
  city: string;
  region: string;
  paymentMethod: "momo" | "card" | "cod";
  momoNetwork?: "mtn" | "telecel" | "at";
  momoNumber?: string;
  orderNotes?: string;
}

export interface PlacedOrder {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  customerInfo: CheckoutForm;
  createdAt: string;
  status: "confirmed" | "processing" | "out_for_delivery" | "delivered";
}

export interface FaqItem {
  question: string;
  answer: string;
  category: "delivery" | "sizing" | "payment" | "care";
}

export type ToastType = "success" | "info" | "warning" | "error";

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: ToastType;
  image?: string;
}
