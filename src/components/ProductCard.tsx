import React, { useState } from "react";
import { 
  Heart, 
  Star, 
  ShoppingBag, 
  Eye, 
  Check, 
  Sparkles,
  Zap
} from "lucide-react";
import { Product } from "../types";
import { useShop } from "../context/ShopContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { 
    openProductDetails, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice 
  } = useShop();

  const [isHovered, setIsHovered] = useState(false);
  const [selectedQuickSize, setSelectedQuickSize] = useState<number>(product.sizes[1] || product.sizes[0]);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!showSizePicker) {
      setShowSizePicker(true);
      return;
    }
    addToCart(product, selectedQuickSize, product.colors[0]?.name, 1);
    setShowSizePicker(false);
  };

  const handleSizeSelect = (e: React.MouseEvent, size: number) => {
    e.stopPropagation();
    setSelectedQuickSize(size);
    addToCart(product, size, product.colors[0]?.name, 1);
    setShowSizePicker(false);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizePicker(false);
      }}
      onClick={() => openProductDetails(product)}
      className="group relative flex flex-col bg-stone-900 border border-white/5 hover:border-white/20 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer"
    >
      {/* Top Image Container */}
      <div className="relative h-36 xs:h-44 sm:h-56 w-full bg-gradient-to-br from-stone-800 to-stone-900 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 overflow-hidden flex items-center justify-center">
        
        {/* Badges: Discount & Best Seller */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 flex flex-col gap-1 pointer-events-none">
          {product.discountPercent && (
            <span className="inline-flex items-center gap-1 bg-amber-400 text-black text-[8px] sm:text-[9px] font-black px-1.5 sm:px-2 py-0.5 rounded uppercase tracking-wider shadow-sm">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isBestSeller && (
            <span className="inline-flex items-center gap-1 bg-stone-900/90 border border-white/10 text-white text-[8px] sm:text-[9px] font-bold px-1.5 sm:px-2 py-0.5 rounded uppercase">
              Top
            </span>
          )}
        </div>

        {/* Wishlist Heart Button */}
        <button
          id={`wishlist-toggle-${product.id}`}
          onClick={handleWishlistClick}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2 right-2 sm:top-3 sm:right-3 z-10 p-1.5 sm:p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
            isFavorited
              ? "bg-rose-500 text-white shadow-lg scale-105"
              : "bg-black/60 text-stone-300 hover:text-white hover:bg-black/80"
          }`}
        >
          <Heart 
            className={`w-3.5 h-3.5 transition-transform active:scale-125 ${
              isFavorited ? "fill-white" : ""
            }`} 
          />
        </button>

        {/* Product Image */}
        <img
          src={imgError ? "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80" : product.image}
          alt={product.name}
          onError={() => setImgError(true)}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Quick View Button overlay on desktop */}
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:flex items-center justify-center pointer-events-none">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-black text-xs font-bold shadow-xl">
            <Eye className="w-3.5 h-3.5" /> Quick View
          </span>
        </div>

        {/* Interactive Quick Size Selector Bar */}
        {showSizePicker && (
          <div 
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 inset-x-0 bg-stone-950/95 border-t border-white/10 p-2 backdrop-blur-md z-20 animate-in slide-in-from-bottom-2 duration-200"
          >
            <div className="text-[9px] font-bold uppercase tracking-wider text-amber-400 mb-1 text-center">
              Select Size:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={(e) => handleSizeSelect(e, size)}
                  className={`w-6 h-6 sm:w-7 sm:h-7 text-[10px] sm:text-xs font-bold rounded-lg border transition-colors ${
                    selectedQuickSize === size
                      ? "bg-white text-black border-white"
                      : "bg-stone-900 border-white/10 text-stone-200 hover:border-white hover:text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Details Section */}
      <div className="px-1 pb-1 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Title */}
          <h4 className="text-xs sm:text-sm font-semibold mb-1 truncate text-white group-hover:text-amber-400 transition-colors">
            {product.name}
          </h4>

          {/* Star Rating */}
          <div className="flex items-center gap-1 mb-1.5 sm:mb-2">
            <span className="text-amber-400 text-[10px] flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-stone-700"}`} />
              ))}
            </span>
            <span className="text-stone-400 text-[10px]">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="flex items-center justify-between mt-auto pt-1.5 sm:pt-2 border-t border-white/5">
          
          {/* Price display */}
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-stone-500 line-through text-[9px] sm:text-[10px]">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className={`text-xs sm:text-sm font-bold ${product.originalPrice ? "text-amber-400" : "text-white"}`}>
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Add to Cart Circular Button */}
          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={handleQuickAdd}
            aria-label="Add to cart"
            className="w-7 h-7 sm:w-8 sm:h-8 bg-white text-black rounded-full flex items-center justify-center hover:bg-amber-400 transition-colors shadow-md active:scale-90"
            title="Add to cart"
          >
            <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>

        </div>

      </div>
    </div>
  );
};
