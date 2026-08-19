import React, { useState } from "react";
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Truck, 
  Sparkles, 
  Tag, 
  ShieldCheck, 
  Plus, 
  Minus 
} from "lucide-react";
import { useShop } from "../context/ShopContext";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    deliveryFee,
    promoCode,
    promoDiscount,
    applyPromoCode,
    removePromoCode,
    cartTotal,
    formatPrice,
    setIsCheckoutOpen,
    scrollToShop
  } = useShop();

  const [inputCode, setInputCode] = useState("");
  const [isApplying, setIsApplying] = useState(false);

  if (!isCartOpen) return null;

  const freeDeliveryThreshold = 400;
  const progressPercent = Math.min(100, (cartSubtotal / freeDeliveryThreshold) * 100);
  const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - cartSubtotal);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    setIsApplying(true);
    setTimeout(() => {
      applyPromoCode(inputCode);
      setIsApplying(false);
      setInputCode("");
    }, 400);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div 
          id="shopping-cart-drawer"
          className="w-screen max-w-md bg-stone-900 border-l border-white/10 text-stone-100 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-serif text-white">Shopping Bag</h2>
                <p className="text-xs text-stone-400">
                  {cart.length} {cart.length === 1 ? "item" : "items"} selected
                </p>
              </div>
            </div>

            <button
              id="close-cart-btn"
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Delivery Meter */}
          <div className="bg-stone-950 p-3.5 border-b border-white/5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-medium text-stone-300 flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                {amountNeededForFreeDelivery === 0 ? (
                  <span className="text-emerald-400 font-bold">Free Delivery Unlocked 🎉</span>
                ) : (
                  <span>Add <strong className="text-amber-400">{formatPrice(amountNeededForFreeDelivery)}</strong> for Free Ghana Delivery</span>
                )}
              </span>
              <span className="text-[10px] text-stone-400 font-mono">
                {Math.round(progressPercent)}%
              </span>
            </div>
            <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-amber-400 transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-950 border border-white/10 flex items-center justify-center text-stone-500">
                  <ShoppingBag className="w-8 h-8 text-stone-400" />
                </div>
                <div>
                  <h3 className="text-base font-serif text-white mb-1">
                    Your bag is empty.
                  </h3>
                  <p className="text-xs text-stone-400 max-w-xs leading-relaxed">
                    Explore our handcrafted footwear collection designed for timeless luxury.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    scrollToShop();
                  }}
                  className="px-6 py-3 rounded-full bg-white text-black font-bold text-xs shadow-lg hover:bg-stone-200 transition-transform active:scale-95"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div 
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="bg-stone-950 border border-white/5 rounded-2xl p-3.5 flex gap-3.5 items-center group transition-colors hover:border-white/20"
                >
                  {/* Product Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl bg-stone-900 border border-white/5 shrink-0"
                  />

                  {/* Item Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-serif text-white truncate">
                      {item.product.name}
                    </h4>
                    
                    <div className="flex items-center gap-2 text-xs text-stone-400 mt-0.5">
                      <span>Size: <strong className="text-amber-400">{item.selectedSize}</strong></span>
                      <span>•</span>
                      <span className="truncate">{item.selectedColor}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Price */}
                      <span className="text-sm font-serif text-amber-400">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center bg-stone-900 border border-white/10 rounded-full">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                          className="p-1 px-2.5 text-stone-400 hover:text-white rounded-l-full transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-1 text-xs font-bold text-white min-w-[1.2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="p-1 px-2.5 text-stone-400 hover:text-white rounded-r-full transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                    className="p-1.5 text-stone-500 hover:text-rose-400 transition-colors self-start"
                    title="Remove item"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer / Totals & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 sm:p-6 bg-stone-950 border-t border-white/10 space-y-4">
              
              {/* Promo Code Input */}
              <form onSubmit={handleApplyCode} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Promo Code (try OSEI10)"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    className="w-full bg-stone-900 border border-white/10 rounded-full pl-9 pr-3 py-2 text-xs text-white uppercase placeholder:normal-case placeholder-stone-500 focus:outline-none focus:border-white font-mono"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isApplying}
                  className="px-4 py-2 rounded-full bg-stone-800 hover:bg-stone-700 border border-white/10 text-xs font-bold text-white transition-colors"
                >
                  {isApplying ? "..." : "Apply"}
                </button>
              </form>

              {/* Applied Promo Code Badge */}
              {promoCode && (
                <div className="flex items-center justify-between bg-amber-400/10 border border-amber-400/30 px-3 py-1.5 rounded-full text-xs text-amber-300">
                  <span className="font-mono font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" /> Code '{promoCode}' active (-{formatPrice(promoDiscount)})
                  </span>
                  <button 
                    onClick={removePromoCode}
                    className="text-stone-400 hover:text-rose-400 text-xs font-bold"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-stone-300 pt-1">
                <div className="flex justify-between">
                  <span className="text-stone-400">Subtotal</span>
                  <span className="font-serif text-white">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Delivery</span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-emerald-400 font-bold uppercase text-[11px]">Free</span>
                    ) : (
                      <span className="font-serif text-white">{formatPrice(deliveryFee)}</span>
                    )}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span className="font-serif">- {formatPrice(promoDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-medium text-white pt-2 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-amber-400 font-serif text-lg">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                id="cart-proceed-checkout-btn"
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 rounded-full bg-white text-black hover:bg-stone-200 font-bold text-xs shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group active:scale-95"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>MoMo & Card Secure Checkout • Fast Dispatch</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
