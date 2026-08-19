import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Sparkles, 
  Phone, 
  ShieldCheck, 
  ChevronRight,
  Truck,
  MapPin,
  Package
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { CATEGORIES } from "../data/products";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { 
    cartCount, 
    wishlist, 
    setIsCartOpen, 
    setIsWishlistOpen, 
    setIsSearchOpen,
    setIsOrderTrackingOpen,
    setActiveCategory,
    scrollToShop
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCategoryClick = (catId: any) => {
    setActiveCategory(catId);
    setMobileMenuOpen(false);
    scrollToShop();
  };

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-[#0a0a0a] border-b border-white/10 text-stone-400 py-1.5 px-4 text-xs font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center bg-white/5 text-amber-400 p-1 rounded-full border border-white/5">
              <Truck className="w-3 h-3 text-amber-400" />
            </span>
            <span>Nationwide Delivery Across Ghana • <strong className="text-white font-semibold">Free Delivery</strong> on orders over GH₵400</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-xs text-stone-400">
            <button
              onClick={() => setIsOrderTrackingOpen(true)}
              className="flex items-center gap-1.5 text-stone-300 hover:text-amber-400 transition-colors"
            >
              <Package className="w-3.5 h-3.5 text-amber-400" />
              <span>Track Order</span>
            </button>
            <span className="text-stone-700">|</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 100% Authentic Quality
            </span>
            <span className="text-stone-700">|</span>
            <a 
              href="tel:+233545419320" 
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-stone-400" /> +233 54 541 9320
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3" 
          : "bg-[#0a0a0a] border-b border-white/10 py-4"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center gap-8">
              <button 
                id="brand-logo-btn"
                onClick={() => handleNavClick("hero")}
                className="group text-left flex items-center gap-2.5 focus:outline-none"
              >
                <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center shadow-md group-hover:bg-amber-400 transition-colors duration-300">
                  <span className="font-['Outfit',sans-serif] font-black text-black text-lg tracking-tighter">O</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-xl sm:text-2xl tracking-tighter uppercase text-white group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    OSEI <span className="text-amber-400 font-light">SLIPPERS</span>
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-stone-500 font-medium -mt-1">
                    Premium Ghana Footwear
                  </span>
                </div>
              </button>

              {/* Desktop Navigation Links */}
              <div className="hidden lg:flex items-center gap-1">
                <button
                  id="nav-home-btn"
                  onClick={() => handleNavClick("hero")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  Home
                </button>
                <button
                  id="nav-shop-btn"
                  onClick={() => handleNavClick("shop-section")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  Shop
                </button>
                <button
                  id="nav-categories-btn"
                  onClick={() => handleNavClick("categories-section")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  Categories
                </button>
                <button
                  id="nav-about-btn"
                  onClick={() => handleNavClick("about-section")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  About Us
                </button>
                <button
                  id="nav-reviews-btn"
                  onClick={() => handleNavClick("reviews-section")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  Reviews
                </button>
                <button
                  id="nav-contact-btn"
                  onClick={() => handleNavClick("contact-section")}
                  className="px-3.5 py-2 text-sm font-medium text-stone-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Header Right Action Icons */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              
              {/* Search Trigger */}
              <button
                id="header-search-btn"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-white/10 rounded-full text-stone-300 hover:text-white transition-colors relative group"
                aria-label="Search slippers"
                title="Search products"
              >
                <Search className="w-5 h-5 group-hover:scale-105 transition-transform" />
              </button>

              {/* Wishlist Trigger */}
              <button
                id="header-wishlist-btn"
                onClick={() => setIsWishlistOpen(true)}
                className="p-2 hover:bg-white/10 rounded-full text-stone-300 hover:text-white transition-colors relative group"
                aria-label="View Wishlist"
                title="Wishlist"
              >
                <Heart className="w-5 h-5 group-hover:scale-105 transition-transform" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-400 rounded-full shadow-md animate-pulse"></span>
                )}
              </button>

              {/* Shopping Cart Trigger */}
              <button
                id="header-cart-btn"
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 py-2 px-4 rounded-full bg-stone-900 border border-white/10 hover:border-white/20 hover:bg-stone-800 text-white transition-all duration-200 group shadow-md"
                aria-label="Shopping Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 text-white group-hover:text-amber-400 transition-colors" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-amber-500 text-black text-[10px] font-extrabold rounded-full flex items-center justify-center shadow-md">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline text-xs font-semibold text-stone-300 group-hover:text-white">
                  Cart
                </span>
              </button>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                id="mobile-menu-toggle-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors ml-1"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0a0a0a]/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top duration-300">
            {/* Quick Search input in mobile menu */}
            <div className="relative">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center gap-2 bg-stone-900 border border-white/10 text-stone-400 px-4 py-2.5 rounded-2xl text-sm hover:border-white/20 text-left"
              >
                <Search className="w-4 h-4 text-amber-400" />
                <span>Search slippers, sizes, styles...</span>
              </button>
            </div>

            {/* Navigation links */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => handleNavClick("hero")}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-white/5 text-sm font-medium text-stone-300 hover:text-white hover:border-white/20 text-left"
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-stone-500" />
              </button>
              <button
                onClick={() => handleNavClick("shop-section")}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-white/5 text-sm font-medium text-stone-300 hover:text-white hover:border-white/20 text-left"
              >
                <span>Shop All</span>
                <ChevronRight className="w-4 h-4 text-stone-500" />
              </button>
              <button
                onClick={() => handleNavClick("categories-section")}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-white/5 text-sm font-medium text-stone-300 hover:text-white hover:border-white/20 text-left"
              >
                <span>Categories</span>
                <ChevronRight className="w-4 h-4 text-stone-500" />
              </button>
              <button
                onClick={() => handleNavClick("about-section")}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-white/5 text-sm font-medium text-stone-300 hover:text-white hover:border-white/20 text-left"
              >
                <span>About Us</span>
                <ChevronRight className="w-4 h-4 text-stone-500" />
              </button>
              <button
                onClick={() => handleNavClick("reviews-section")}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-white/5 text-sm font-medium text-stone-300 hover:text-white hover:border-white/20 text-left"
              >
                <span>Reviews</span>
                <ChevronRight className="w-4 h-4 text-stone-500" />
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsOrderTrackingOpen(true);
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-stone-900 border border-amber-400/20 text-sm font-medium text-amber-400 hover:text-white hover:border-amber-400/40 text-left"
              >
                <span className="flex items-center gap-1.5">
                  <Package className="w-3.5 h-3.5" />
                  <span>Track Order</span>
                </span>
                <ChevronRight className="w-4 h-4 text-amber-400/60" />
              </button>
            </div>

            {/* Direct Category Badges */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
                Popular Categories
              </span>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className="text-xs bg-stone-900 border border-white/5 hover:border-white/20 text-stone-300 hover:text-white px-3 py-1.5 rounded-xl transition-colors"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Contact Bar */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-stone-400">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400" /> +233 54 541 9320
              </span>
              <span className="text-amber-400 font-semibold">Nationwide Delivery</span>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
