import React from "react";
import { 
  X, 
  Heart, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Star 
} from "lucide-react";
import { useShop } from "../context/ShopContext";

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    products,
    addToCart,
    formatPrice,
    openProductDetails,
    scrollToShop
  } = useShop();

  if (!isWishlistOpen) return null;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={() => setIsWishlistOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div 
          id="wishlist-drawer"
          className="w-screen max-w-md bg-stone-900 border-l border-white/10 text-stone-100 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
              </div>
              <div>
                <h2 className="text-lg font-serif text-white">Saved Styles</h2>
                <p className="text-xs text-stone-400">
                  {wishlist.length} {wishlist.length === 1 ? "pair" : "pairs"} saved
                </p>
              </div>
            </div>

            <button
              id="close-wishlist-btn"
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-950 border border-white/10 flex items-center justify-center text-stone-500">
                  <Heart className="w-8 h-8 text-rose-400/50" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-white mb-1">
                    Your wishlist is empty
                  </h3>
                  <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
                    Tap the heart icon on any slipper to save your favorite styles for later.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsWishlistOpen(false);
                    scrollToShop();
                  }}
                  className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs shadow-lg hover:bg-stone-200 transition-transform active:scale-95"
                >
                  Browse Slippers
                </button>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div 
                  key={product.id}
                  className="bg-stone-950 border border-white/5 rounded-2xl p-3.5 flex gap-3.5 items-center group hover:border-white/20 transition-colors"
                >
                  {/* Thumbnail */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-18 h-18 object-cover rounded-xl bg-stone-900 border border-white/5 shrink-0 cursor-pointer"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      openProductDetails(product);
                    }}
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 text-[11px] text-amber-400 mb-0.5">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span className="font-bold text-white">{product.rating}</span>
                      <span className="text-stone-500">({product.reviewCount})</span>
                    </div>

                    <h4 
                      onClick={() => {
                        setIsWishlistOpen(false);
                        openProductDetails(product);
                      }}
                      className="text-sm font-serif text-white truncate hover:text-amber-400 cursor-pointer transition-colors"
                    >
                      {product.name}
                    </h4>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-serif text-amber-400">
                        {formatPrice(product.price)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0]?.name, 1);
                          }}
                          className="px-3 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:bg-stone-200 transition-transform active:scale-95 flex items-center gap-1"
                        >
                          <ShoppingBag className="w-3 h-3" />
                          <span>Add</span>
                        </button>

                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="p-1.5 text-stone-500 hover:text-rose-400 transition-colors"
                          aria-label="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Action */}
          {wishlistProducts.length > 0 && (
            <div className="p-5 sm:p-6 bg-stone-950 border-t border-white/10">
              <button
                onClick={() => {
                  wishlistProducts.forEach(p => {
                    addToCart(p, p.sizes[1] || p.sizes[0], p.colors[0]?.name, 1);
                  });
                }}
                className="w-full py-3.5 rounded-full bg-stone-800 hover:bg-stone-700 border border-white/10 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                <span>Move All to Bag</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
