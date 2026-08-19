import React from "react";
import { 
  Home, 
  ShoppingBag, 
  Search, 
  Heart, 
  Package
} from "lucide-react";
import { useShop } from "../context/ShopContext";

interface MobileBottomNavProps {
  onNavigate: (sectionId: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onNavigate }) => {
  const { 
    cartCount, 
    wishlist, 
    setIsCartOpen, 
    setIsWishlistOpen, 
    setIsSearchOpen,
    scrollToShop
  } = useShop();

  return (
    <div 
      id="mobile-bottom-navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 shadow-2xl transition-all duration-300 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        
        {/* Home */}
        <button
          id="mobile-nav-home-btn"
          onClick={() => {
            onNavigate("hero");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex flex-col items-center justify-center py-1 px-3 text-stone-400 hover:text-white active:scale-95 transition-all"
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Home</span>
        </button>

        {/* Shop */}
        <button
          id="mobile-nav-shop-btn"
          onClick={scrollToShop}
          className="flex flex-col items-center justify-center py-1 px-3 text-stone-400 hover:text-white active:scale-95 transition-all"
        >
          <ShoppingBag className="w-5 h-5 mb-0.5 text-amber-400" />
          <span className="text-[10px] font-medium tracking-tight text-stone-200">Shop</span>
        </button>

        {/* Search */}
        <button
          id="mobile-nav-search-btn"
          onClick={() => setIsSearchOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-3 text-stone-400 hover:text-white active:scale-95 transition-all"
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] font-medium tracking-tight">Search</span>
        </button>

        {/* Wishlist */}
        <button
          id="mobile-nav-wishlist-btn"
          onClick={() => setIsWishlistOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-3 text-stone-400 hover:text-white active:scale-95 transition-all relative"
        >
          <div className="relative">
            <Heart className="w-5 h-5 mb-0.5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border border-black shadow-sm animate-pulse" />
            )}
          </div>
          <span className="text-[10px] font-medium tracking-tight">Saved</span>
        </button>

        {/* Cart */}
        <button
          id="mobile-nav-cart-btn"
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-3 text-stone-400 hover:text-white active:scale-95 transition-all relative"
        >
          <div className="relative">
            <div className="w-7 h-7 rounded-full bg-stone-900 border border-white/15 flex items-center justify-center text-white mb-0.5">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 text-black text-[9px] font-black rounded-full flex items-center justify-center shadow-md">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-semibold text-white">Cart</span>
        </button>

      </div>
    </div>
  );
};
