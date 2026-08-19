import React, { useState, useEffect, useRef } from "react";
import { 
  Search, 
  X, 
  ArrowRight, 
  Star, 
  ShoppingBag, 
  Layers, 
  Sparkles 
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { CATEGORIES } from "../data/products";
import { ProductCategory } from "../types";

export const SearchModal: React.FC = () => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    products, 
    openProductDetails, 
    formatPrice,
    setActiveCategory,
    scrollToShop
  } = useShop();

  const [term, setTerm] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setTerm("");
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const normalized = term.trim().toLowerCase();

  const results = normalized === "" 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(normalized) ||
        p.categoryName.toLowerCase().includes(normalized) ||
        p.description.toLowerCase().includes(normalized) ||
        p.tagline.toLowerCase().includes(normalized)
      );

  const handleCategoryClick = (cat: ProductCategory) => {
    setActiveCategory(cat);
    setIsSearchOpen(false);
    scrollToShop();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-start justify-center p-4 sm:p-6 md:p-10 animate-in fade-in duration-200">
      
      <div 
        id="search-modal-container"
        className="w-full max-w-2xl bg-stone-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col mt-12 sm:mt-16"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-stone-950">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search slippers, slides, leather, beach, sizes..."
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-stone-500 focus:outline-none"
          />
          {term && (
            <button
              onClick={() => setTerm("")}
              className="p-1 rounded-full text-stone-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="px-3 py-1.5 rounded-full bg-stone-800 text-stone-300 hover:text-white text-xs font-semibold"
          >
            Esc
          </button>
        </div>

        {/* Results / Suggestions Body */}
        <div className="max-h-[60vh] overflow-y-auto p-5 sm:p-6 space-y-4">
          
          {/* Active Search Results */}
          {term !== "" && results.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-serif uppercase tracking-wider text-stone-400 flex items-center justify-between">
                <span>Matching Slippers ({results.length})</span>
                <span className="text-amber-400 lowercase italic">click to view details</span>
              </div>

              <div className="space-y-2">
                {results.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      openProductDetails(product);
                    }}
                    className="p-3 bg-stone-950 border border-white/5 hover:border-white/20 rounded-2xl flex items-center gap-3.5 cursor-pointer transition-all hover:bg-stone-850 group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 rounded-xl object-cover bg-stone-900 border border-white/5 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                        {product.categoryName}
                      </div>
                      <h4 className="text-sm font-serif text-white group-hover:text-amber-300 transition-colors truncate">
                        {product.name}
                      </h4>
                      <p className="text-xs text-stone-400 line-clamp-1">
                        {product.tagline}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-serif text-amber-400 block">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-medium">In Stock</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* No Results Found State */}
          {term !== "" && results.length === 0 && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-stone-950 border border-white/10 flex items-center justify-center mx-auto text-stone-400">
                <Search className="w-6 h-6 text-amber-400/60" />
              </div>
              <div>
                <h3 className="text-base font-serif text-white mb-1">
                  No footwear found for "{term}"
                </h3>
                <p className="text-xs text-stone-400 max-w-sm mx-auto">
                  Try searching for terms like "leather", "cloud", "beach", "slides", or browse our curated categories below.
                </p>
              </div>
            </div>
          )}

          {/* Quick Categories Browse */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-serif uppercase tracking-wider text-stone-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span>Browse Popular Categories</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className="p-3 bg-stone-950 border border-white/5 hover:border-white/20 text-left rounded-2xl group transition-all"
                >
                  <div className="text-xs font-serif text-white group-hover:text-amber-300">
                    {cat.name}
                  </div>
                  <div className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                    <span>{cat.count} styles</span>
                    <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Popular Search Tags */}
          <div className="pt-2">
            <span className="text-[11px] font-medium text-stone-400 block mb-2">Popular Searches:</span>
            <div className="flex flex-wrap gap-1.5">
              {["Leather Slides", "Beach Slippers", "GH₵149.99", "Men's Comfort", "Size 42", "Cloud Foam"].map(tag => (
                <button
                  key={tag}
                  onClick={() => setTerm(tag)}
                  className="text-xs bg-stone-950 border border-white/5 text-stone-300 hover:text-amber-400 hover:border-white/20 px-3 py-1 rounded-full transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
