import React, { useState, useMemo, useEffect } from "react";
import { 
  Filter, 
  ArrowUpDown, 
  Sparkles, 
  Layers, 
  RotateCcw, 
  Check, 
  SlidersHorizontal,
  Grid3X3,
  Flame
} from "lucide-react";
import { Product, ProductCategory } from "../types";
import { ProductCard } from "./ProductCard";
import { useShop } from "../context/ShopContext";

export const ProductGrid: React.FC = () => {
  const { 
    products, 
    activeCategory, 
    setActiveCategory 
  } = useShop();

  const [priceFilter, setPriceFilter] = useState<"all" | "under-150" | "150-200" | "200-250" | "above-250">("all");
  const [sortBy, setSortBy] = useState<"featured" | "newest" | "price-asc" | "price-desc" | "rating">("featured");
  const [isLoading, setIsLoading] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Category filter tabs
  const categories: { id: ProductCategory; label: string }[] = [
    { id: "all", label: "All Slippers" },
    { id: "mens", label: "Men's" },
    { id: "womens", label: "Women's" },
    { id: "casual", label: "Casual" },
    { id: "premium", label: "Premium" },
    { id: "beach", label: "Beach" },
    { id: "everyday", label: "Everyday" },
  ];

  // Price ranges
  const priceOptions = [
    { id: "all", label: "All Prices" },
    { id: "under-150", label: "Under GH₵150" },
    { id: "150-200", label: "GH₵150 – GH₵200" },
    { id: "200-250", label: "GH₵200 – GH₵250" },
    { id: "above-250", label: "Above GH₵250" },
  ];

  // Brief smooth loading transition on filter change
  const handleCategoryChange = (cat: ProductCategory) => {
    setIsLoading(true);
    setActiveCategory(cat);
    setTimeout(() => setIsLoading(false), 200);
  };

  const handlePriceChange = (val: any) => {
    setIsLoading(true);
    setPriceFilter(val);
    setTimeout(() => setIsLoading(false), 200);
  };

  const handleSortChange = (val: any) => {
    setIsLoading(true);
    setSortBy(val);
    setTimeout(() => setIsLoading(false), 200);
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setPriceFilter("all");
    setSortBy("featured");
  };

  // Filter & Sort computation
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category check
      if (activeCategory !== "all" && product.category !== activeCategory) {
        return false;
      }

      // Price range check
      if (priceFilter === "under-150" && product.price >= 150) return false;
      if (priceFilter === "150-200" && (product.price < 150 || product.price > 200)) return false;
      if (priceFilter === "200-250" && (product.price < 200 || product.price > 250)) return false;
      if (priceFilter === "above-250" && product.price <= 250) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [products, activeCategory, priceFilter, sortBy]);

  return (
    <section id="shop-section" className="py-14 md:py-20 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase block mb-1">
              Handcrafted Footwear
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
              Featured Collection
            </h2>
          </div>
          <p className="text-sm text-stone-400 max-w-md">
            Showing <strong className="text-white font-medium">{filteredProducts.length}</strong> styles priced in authentic Ghanaian Cedi (GH₵).
          </p>
        </div>

        {/* Category Horizontal Navigation Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                activeCategory === cat.id
                  ? "bg-white text-black shadow-md scale-102"
                  : "bg-stone-900 border border-white/5 text-stone-300 hover:text-white hover:border-white/20"
              }`}
            >
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Filters & Sorting Control Bar */}
        <div className="bg-stone-900 border border-white/5 rounded-2xl p-3.5 sm:p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-3.5 sm:gap-4">
          
          {/* Price Range Filter Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-none touch-pan-x">
            <span className="text-xs font-bold text-stone-400 flex items-center gap-1 shrink-0 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400" /> Price:
            </span>
            {priceOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handlePriceChange(opt.id as any)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
                  priceFilter === opt.id
                    ? "bg-white text-black font-bold"
                    : "bg-stone-950 border border-white/5 text-stone-400 hover:text-white hover:border-white/20"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sort Dropdown & Clear */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto justify-between md:justify-end border-t border-white/5 md:border-t-0 pt-2.5 md:pt-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-stone-400 flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5 text-amber-400" /> Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value as any)}
                className="bg-stone-950 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white focus:outline-none focus:border-white font-medium"
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {(activeCategory !== "all" || priceFilter !== "all" || sortBy !== "featured") && (
              <button
                onClick={resetFilters}
                className="text-xs text-stone-400 hover:text-rose-400 flex items-center gap-1 transition-colors px-2 py-1"
                title="Reset all filters"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>

        </div>

        {/* Product Cards Grid */}
        {isLoading ? (
          /* Skeleton Loader */
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-stone-900 border border-white/5 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3 space-y-3 animate-pulse">
                <div className="h-36 sm:h-52 bg-stone-800 rounded-xl sm:rounded-2xl w-full" />
                <div className="space-y-2 px-1">
                  <div className="h-3.5 bg-stone-800 rounded w-3/4" />
                  <div className="h-3 bg-stone-800 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          /* Empty Search/Filter State */
          <div className="py-16 text-center space-y-4 bg-stone-900 border border-white/5 rounded-3xl p-8">
            <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-amber-400">
              <Filter className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-serif italic text-white mb-1">
                No matching slippers found
              </h3>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                Try widening your price range or switching to "All Slippers" to see our full catalogue.
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs hover:bg-stone-200 transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Actual Grid */
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
