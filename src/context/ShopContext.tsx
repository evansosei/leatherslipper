import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, CartItem, WishlistItem, ToastNotification, ToastType, ProductCategory, CheckoutForm, PlacedOrder } from "../types";
import { PRODUCTS } from "../data/products";

interface ShopContextType {
  // Products
  products: Product[];
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  openProductDetails: (product: Product) => void;
  closeProductDetails: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, selectedSize: number, selectedColor?: string, quantity?: number) => void;
  removeFromCart: (productId: string, selectedSize: number, selectedColor: string) => void;
  updateQuantity: (productId: string, selectedSize: number, selectedColor: string, newQty: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  promoCode: string;
  promoDiscount: number;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Wishlist
  wishlist: string[]; // array of product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;

  // Navigation / Search / Filters
  activeCategory: ProductCategory;
  setActiveCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  isOrderTrackingOpen: boolean;
  setIsOrderTrackingOpen: (open: boolean) => void;

  // Checkout & Orders
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  lastPlacedOrder: PlacedOrder | null;
  setLastPlacedOrder: (order: PlacedOrder | null) => void;
  placeOrder: (customerInfo: CheckoutForm) => Promise<PlacedOrder>;
  ordersHistory: PlacedOrder[];
  findOrderByQuery: (query: string) => PlacedOrder | undefined;

  // Recently Viewed & Reviews
  recentlyViewed: Product[];
  addReviewToProduct: (productId: string, review: { userName: string; userLocation: string; rating: number; comment: string }) => void;

  // Toasts
  toasts: ToastNotification[];
  addToast: (title: string, message: string, type?: ToastType, image?: string) => void;
  removeToast: (id: string) => void;

  // Helpers
  formatPrice: (amount: number) => string;
  scrollToShop: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const CART_STORAGE_KEY = "osei_slippers_cart_v1";
const WISHLIST_STORAGE_KEY = "osei_slippers_wishlist_v1";
const ORDERS_STORAGE_KEY = "osei_slippers_orders_v1";
const RECENTLY_VIEWED_KEY = "osei_slippers_recently_viewed_v1";

export function formatGHC(amount: number): string {
  return `GH₵${amount.toFixed(2)}`;
}

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist State
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders History
  const [ordersHistory, setOrdersHistory] = useState<PlacedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState<PlacedOrder | null>(null);

  // Recently Viewed State
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(RECENTLY_VIEWED_KEY);
      if (saved) {
        const ids: string[] = JSON.parse(saved);
        return ids.map(id => PRODUCTS.find(p => p.id === id)).filter((p): p is Product => Boolean(p));
      }
      return [];
    } catch {
      return [];
    }
  });

  // UI Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isOrderTrackingOpen, setIsOrderTrackingOpen] = useState(false);

  // Filters
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Promo Code
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // Sync with LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error("Failed to save wishlist to localStorage", e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(ordersHistory));
    } catch (e) {
      console.error("Failed to save orders history to localStorage", e);
    }
  }, [ordersHistory]);

  useEffect(() => {
    try {
      const ids = recentlyViewed.map(p => p.id);
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(ids));
    } catch (e) {
      console.error("Failed to save recently viewed to localStorage", e);
    }
  }, [recentlyViewed]);

  const addToast = (title: string, message: string, type: ToastType = "success", image?: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, title, message, type, image }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 6);
    });
  };

  const openProductDetails = (product: Product) => {
    setSelectedProduct(product);
    addToRecentlyViewed(product);
  };

  const closeProductDetails = () => {
    setSelectedProduct(null);
  };

  const addReviewToProduct = (
    productId: string, 
    reviewData: { userName: string; userLocation: string; rating: number; comment: string }
  ) => {
    const newReview = {
      id: `rev-${Date.now()}`,
      userName: reviewData.userName,
      userLocation: reviewData.userLocation,
      rating: reviewData.rating,
      date: "Just now",
      comment: reviewData.comment,
      verifiedPurchase: true,
      helpfulCount: 0
    };

    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const updatedReviews = [newReview, ...p.reviews];
        const newRating = Number((updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length).toFixed(1));
        return {
          ...p,
          reviews: updatedReviews,
          reviewCount: updatedReviews.length,
          rating: newRating
        };
      }
      return p;
    }));

    if (selectedProduct && selectedProduct.id === productId) {
      setSelectedProduct(prev => prev ? {
        ...prev,
        reviews: [newReview, ...prev.reviews],
        reviewCount: prev.reviewCount + 1
      } : null);
    }

    addToast("Review Submitted", "Thank you for reviewing your Osei Slippers!", "success");
  };

  const findOrderByQuery = (query: string): PlacedOrder | undefined => {
    const clean = query.trim().toUpperCase();
    if (!clean) return undefined;
    return ordersHistory.find(
      o => o.orderId.toUpperCase() === clean || 
           o.orderId.toUpperCase() === `OS-${clean}` ||
           o.customerInfo.phoneNumber.replace(/\s+/g, "") === clean.replace(/\s+/g, "")
    );
  };

  const addToCart = (
    product: Product, 
    selectedSize: number, 
    selectedColor?: string, 
    quantity: number = 1
  ) => {
    const chosenColor = selectedColor || product.colors[0]?.name || "Standard";
    
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(
        item => item.product.id === product.id && 
                item.selectedSize === selectedSize && 
                item.selectedColor === chosenColor
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        return [
          ...prevCart,
          {
            product,
            selectedSize,
            selectedColor: chosenColor,
            quantity
          }
        ];
      }
    });

    addToast(
      "Added to Cart",
      `“${product.name}” (Size ${selectedSize}) added to your cart.`,
      "success",
      product.image
    );
  };

  const removeFromCart = (productId: string, selectedSize: number, selectedColor: string) => {
    setCart(prev => prev.filter(
      item => !(item.product.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor)
    ));
    addToast("Item Removed", "Product removed from your shopping cart.", "info");
  };

  const updateQuantity = (productId: string, selectedSize: number, selectedColor: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(productId, selectedSize, selectedColor);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedSize === selectedSize && item.selectedColor === selectedColor) {
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (wishlist.includes(productId)) {
      setWishlist(prev => prev.filter(id => id !== productId));
      addToast(
        "Removed from Wishlist", 
        product ? `Removed “${product.name}” from your wishlist.` : "Item removed from wishlist.", 
        "info"
      );
    } else {
      setWishlist(prev => [...prev, productId]);
      addToast(
        "Saved to Wishlist", 
        product ? `“${product.name}” saved to your wishlist!` : "Item saved to wishlist.", 
        "success",
        product?.image
      );
    }
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartSubtotal = cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  // Delivery fee: GH₵20.00 standard, FREE if subtotal >= GH₵400
  const deliveryFee = cartSubtotal >= 400 || cartSubtotal === 0 ? 0 : 20.00;

  const applyPromoCode = (code: string): boolean => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === "OSEI10" || trimmed === "COMFORT10") {
      setPromoCode(trimmed);
      const discount = cartSubtotal * 0.10;
      setPromoDiscount(discount);
      addToast("Promo Applied!", "10% discount applied to your order.", "success");
      return true;
    } else if (trimmed === "ACCRA20") {
      setPromoCode(trimmed);
      setPromoDiscount(20.00);
      addToast("Promo Applied!", "GH₵20.00 voucher deducted from your order.", "success");
      return true;
    } else {
      addToast("Invalid Code", "Please check your promo code and try again.", "error");
      return false;
    }
  };

  const removePromoCode = () => {
    setPromoCode("");
    setPromoDiscount(0);
    addToast("Promo Removed", "Discount code removed.", "info");
  };

  const cartTotal = Math.max(0, cartSubtotal + deliveryFee - promoDiscount);

  const placeOrder = async (customerInfo: CheckoutForm): Promise<PlacedOrder> => {
    const orderId = `OS-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: PlacedOrder = {
      orderId,
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee,
      discount: promoDiscount,
      total: cartTotal,
      customerInfo,
      createdAt: new Date().toISOString(),
      status: "confirmed"
    };

    setOrdersHistory(prev => [newOrder, ...prev]);
    setLastPlacedOrder(newOrder);
    clearCart();
    setPromoCode("");
    setPromoDiscount(0);
    
    addToast(
      "Order Confirmed!", 
      `Order #${orderId} has been successfully placed. We're preparing your package!`, 
      "success"
    );

    return newOrder;
  };

  const scrollToShop = () => {
    const el = document.getElementById("shop-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        selectedProduct,
        setSelectedProduct,
        openProductDetails,
        closeProductDetails,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        deliveryFee,
        promoCode,
        promoDiscount,
        applyPromoCode,
        removePromoCode,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        wishlist,
        toggleWishlist,
        isInWishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        isOrderTrackingOpen,
        setIsOrderTrackingOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        lastPlacedOrder,
        setLastPlacedOrder,
        placeOrder,
        ordersHistory,
        findOrderByQuery,
        recentlyViewed,
        addReviewToProduct,
        toasts,
        addToast,
        removeToast,
        formatPrice: formatGHC,
        scrollToShop
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};
