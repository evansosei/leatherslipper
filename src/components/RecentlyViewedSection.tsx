import React from "react";
import { History, Eye, ArrowRight, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const RecentlyViewedSection: React.FC = () => {
  const { recentlyViewed, openProductDetails, formatPrice } = useShop();

  if (!recentlyViewed || recentlyViewed.length === 0) return null;

  return (
    <section id="recently-viewed-section" className="py-12 bg-stone-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-serif text-white">
                Recently Viewed Footwear
              </h3>
              <p className="text-xs text-stone-400">
                Quickly revisit slippers you were browsing
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {recentlyViewed.map((product) => (
            <div
              key={product.id}
              onClick={() => openProductDetails(product)}
              className="group bg-stone-900 border border-white/5 hover:border-white/20 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-square bg-stone-950 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 rounded-full bg-white text-black text-xs font-semibold flex items-center gap-1 shadow-lg">
                    <Eye className="w-3 h-3" /> Quick View
                  </span>
                </div>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-amber-400 font-semibold block truncate">
                    {product.categoryName}
                  </span>
                  <h4 className="text-xs font-serif text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                </div>

                <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-serif text-amber-400">
                    {formatPrice(product.price)}
                  </span>
                  <div className="flex items-center gap-0.5 text-[10px] text-stone-400">
                    <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
