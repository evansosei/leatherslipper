import React from "react";
import { ArrowRight, Layers, Sparkles, Footprints, Heart, Sun, Feather, Star } from "lucide-react";
import { CATEGORIES } from "../data/products";
import { useShop } from "../context/ShopContext";
import { ProductCategory } from "../types";

export const CategoriesSection: React.FC = () => {
  const { setActiveCategory, scrollToShop, activeCategory } = useShop();

  const handleCategorySelect = (categoryId: ProductCategory) => {
    setActiveCategory(categoryId);
    scrollToShop();
  };

  const categoryIcons: Record<string, React.ReactNode> = {
    mens: <Footprints className="w-5 h-5" />,
    womens: <Heart className="w-5 h-5" />,
    casual: <Feather className="w-5 h-5" />,
    premium: <Star className="w-5 h-5" />,
    beach: <Sun className="w-5 h-5" />,
    everyday: <Sparkles className="w-5 h-5" />,
  };

  return (
    <section id="categories-section" className="py-12 md:py-16 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase block mb-1">
              Curated Footwear
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif italic text-white">
              Categories
            </h3>
          </div>
          <button 
            onClick={() => handleCategorySelect("all")}
            className="text-xs text-amber-400 font-bold uppercase tracking-wider hover:text-white transition-colors"
          >
            View All
          </button>
        </div>

        {/* Sophisticated Dark Quick Category Selector */}
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`bg-stone-900 border p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl flex flex-col items-center gap-1.5 sm:gap-2.5 hover:bg-stone-800 transition-all cursor-pointer group active:scale-95 ${
                activeCategory === cat.id ? "border-amber-400/60 bg-stone-800 shadow-lg shadow-amber-500/5" : "border-white/5"
              }`}
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 rounded-full flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                {categoryIcons[cat.id] || <Layers className="w-4 h-4 sm:w-5 sm:h-5" />}
              </div>
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-tighter text-stone-200 group-hover:text-white text-center truncate w-full">
                {cat.name}
              </span>
            </div>
          ))}
        </div>

        {/* Detailed Image Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 pt-2 sm:pt-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-stone-900 border border-white/5 hover:border-white/20 transition-all duration-500 hover:shadow-2xl cursor-pointer flex flex-col h-60 sm:h-72 active:scale-[0.99]"
            >
              {/* Background Image with Zoom on Hover */}
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 group-hover:via-black/50 transition-colors duration-500" />
              </div>

              {/* Top Tag */}
              <div className="relative z-10 p-4 sm:p-5 flex justify-between items-start">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-stone-950/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                  {cat.count} Styles
                </span>
                <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-stone-900/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-stone-300 group-hover:text-black group-hover:bg-white transition-all duration-300">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              {/* Bottom Content Area */}
              <div className="relative z-10 mt-auto p-4 sm:p-5 space-y-1 sm:space-y-1.5">
                <h4 className="text-base sm:text-lg font-serif italic text-white group-hover:text-amber-300 transition-colors duration-300">
                  {cat.name}
                </h4>
                <p className="text-xs text-stone-300 sm:text-stone-400 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
