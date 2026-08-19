import React, { useState } from "react";
import { 
  X, 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  CheckCircle2, 
  Sparkles, 
  MessageCircle, 
  ArrowLeft,
  ShoppingBag,
  ExternalLink
} from "lucide-react";
import confetti from "canvas-confetti";
import { useShop } from "../context/ShopContext";
import { CheckoutForm, PlacedOrder } from "../types";
import { GHANA_REGIONS, POPULAR_CITIES } from "../data/products";

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cart,
    cartSubtotal,
    deliveryFee,
    promoDiscount,
    cartTotal,
    formatPrice,
    placeOrder,
    lastPlacedOrder,
    setLastPlacedOrder,
    setIsOrderTrackingOpen,
    scrollToShop
  } = useShop();

  const [formData, setFormData] = useState<CheckoutForm>({
    fullName: "",
    phoneNumber: "",
    email: "",
    deliveryAddress: "",
    city: "Accra",
    region: "Greater Accra",
    paymentMethod: "momo",
    momoNetwork: "mtn",
    momoNumber: "",
    orderNotes: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<PlacedOrder | null>(null);

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setCompletedOrder(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 && !completedOrder) return;

    setIsSubmitting(true);

    try {
      const order = await placeOrder(formData);
      setCompletedOrder(order);
      
      // Fire confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore if canvas not available
      }
    } catch (error) {
      console.error("Failed to place order", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp Order Confirmation link
  const getWhatsAppConfirmationUrl = (order: PlacedOrder) => {
    const itemsText = order.items.map(
      i => `• ${i.product.name} (Size: ${i.selectedSize}, Qty: ${i.quantity}) - ${formatPrice(i.product.price * i.quantity)}`
    ).join("%0A");

    const message = `*NEW ORDER ON OSEI SLIPPERS*%0A%0A` +
      `*Order ID:* ${order.orderId}%0A` +
      `*Customer:* ${order.customerInfo.fullName}%0A` +
      `*Phone:* ${order.customerInfo.phoneNumber}%0A` +
      `*Delivery Address:* ${order.customerInfo.deliveryAddress}, ${order.customerInfo.city}, ${order.customerInfo.region}%0A` +
      `*Payment Method:* ${order.customerInfo.paymentMethod.toUpperCase()}%0A%0A` +
      `*Items:*%0A${itemsText}%0A%0A` +
      `*Total Amount:* ${formatPrice(order.total)}%0A%0A` +
      `Please confirm my delivery schedule. Thank you!`;

    return `https://wa.me/233545419320?text=${message}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      <div 
        id="checkout-modal-container"
        className="relative w-full max-w-3xl bg-stone-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-serif text-white">
                {completedOrder ? "Order Confirmed" : "Secure Checkout"}
              </h2>
              <p className="text-xs text-stone-400">
                {completedOrder ? `Order #${completedOrder.orderId}` : "Ghana nationwide delivery & flexible payment"}
              </p>
            </div>
          </div>

          <button
            id="close-checkout-btn"
            onClick={handleClose}
            className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-6 md:p-8">
          
          {/* Order Completed Success View */}
          {completedOrder ? (
            <div className="space-y-6 text-center py-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-in zoom-in-50 duration-300">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Thank You For Your Order
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-white mt-1">
                  Your Osei Slippers Are Being Prepared
                </h3>
                <p className="text-sm text-stone-300 max-w-md mx-auto mt-2 leading-relaxed">
                  We've received your order <strong className="text-white font-mono">#{completedOrder.orderId}</strong>. Our Accra dispatch team will contact you at <strong className="text-amber-400">{completedOrder.customerInfo.phoneNumber}</strong> before delivery.
                </p>
              </div>

              {/* Order Summary Box */}
              <div className="bg-stone-950 p-5 rounded-2xl border border-white/5 text-left max-w-lg mx-auto space-y-3">
                <div className="flex justify-between items-center text-xs border-b border-white/10 pb-2">
                  <span className="text-stone-400">Deliver To:</span>
                  <span className="text-white font-medium">
                    {completedOrder.customerInfo.fullName} ({completedOrder.customerInfo.city}, {completedOrder.customerInfo.region})
                  </span>
                </div>

                <div className="space-y-2 py-1">
                  {completedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <span className="text-stone-300 truncate max-w-[200px]">
                        {item.product.name} (Size {item.selectedSize}) × {item.quantity}
                      </span>
                      <span className="text-amber-400 font-serif">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center text-sm font-medium border-t border-white/10 pt-2 text-white">
                  <span>Total Payable:</span>
                  <span className="text-amber-400 font-serif text-base">
                    {formatPrice(completedOrder.total)}
                  </span>
                </div>
              </div>

              {/* WhatsApp Quick Confirmation & Track Buttons */}
              <div className="space-y-3 max-w-lg mx-auto pt-2">
                <a
                  href={getWhatsAppConfirmationUrl(completedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Order to WhatsApp for Faster Dispatch</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      handleClose();
                      setIsOrderTrackingOpen(true);
                    }}
                    className="w-full py-3 px-4 rounded-full bg-white text-black font-bold text-xs hover:bg-stone-200 transition-colors flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <Truck className="w-4 h-4 text-black" />
                    <span>Track Slipper Delivery</span>
                  </button>

                  <button
                    onClick={() => {
                      handleClose();
                      scrollToShop();
                    }}
                    className="w-full py-3 px-4 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white font-medium text-xs transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>

            </div>
          ) : (
            /* Checkout Form View */
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Left: Customer Info & Address */}
                <div className="md:col-span-7 space-y-6">
                  
                  {/* Step 1: Customer Details */}
                  <div className="space-y-4">
                    <h3 className="text-sm font-serif text-white uppercase tracking-wider flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-400 text-black text-xs font-black flex items-center justify-center">1</span>
                      Customer Information
                    </h3>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Kwame Mensah"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-stone-300 mb-1">
                            Ghana Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. 024 412 3456"
                            value={formData.phoneNumber}
                            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                            className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-stone-300 mb-1">
                            Email Address (Optional)
                          </label>
                          <input
                            type="email"
                            placeholder="kwame@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Delivery Destination */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <h3 className="text-sm font-serif text-white uppercase tracking-wider flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-400 text-black text-xs font-black flex items-center justify-center">2</span>
                      Delivery Destination (Ghana)
                    </h3>

                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-stone-300 mb-1">
                            Region *
                          </label>
                          <select
                            value={formData.region}
                            onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                            className="w-full bg-stone-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                          >
                            {GHANA_REGIONS.map(reg => (
                              <option key={reg} value={reg} className="bg-stone-900">{reg}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-stone-300 mb-1">
                            City / Town *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Accra, Kumasi, Tema, Takoradi"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">
                          Delivery Address & Landmarks *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. House 14, Ring Road Central, near Total Filling Station"
                          value={formData.deliveryAddress}
                          onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                          className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-stone-300 mb-1">
                          Order Notes (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Call before arrival, leave with security..."
                          value={formData.orderNotes}
                          onChange={(e) => setFormData({ ...formData, orderNotes: e.target.value })}
                          className="w-full bg-stone-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Payment Method */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <h3 className="text-sm font-serif text-white uppercase tracking-wider flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-amber-400 text-black text-xs font-black flex items-center justify-center">3</span>
                      Payment Method
                    </h3>

                    <div className="grid grid-cols-3 gap-2.5">
                      {/* MoMo */}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: "momo" })}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          formData.paymentMethod === "momo"
                            ? "bg-amber-400/10 border-amber-400 text-white shadow-md"
                            : "bg-stone-950 border-white/10 text-stone-400 hover:border-white/20"
                        }`}
                      >
                        <Smartphone className="w-4 h-4 text-amber-400 mb-1.5" />
                        <div className="text-xs font-bold text-white">Mobile Money</div>
                        <div className="text-[10px] text-stone-400">MTN / Telecel / AT</div>
                      </button>

                      {/* Card */}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: "card" })}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          formData.paymentMethod === "card"
                            ? "bg-amber-400/10 border-amber-400 text-white shadow-md"
                            : "bg-stone-950 border-white/10 text-stone-400 hover:border-white/20"
                        }`}
                      >
                        <CreditCard className="w-4 h-4 text-amber-400 mb-1.5" />
                        <div className="text-xs font-bold text-white">Bank Card</div>
                        <div className="text-[10px] text-stone-400">Visa / Mastercard</div>
                      </button>

                      {/* Cash on Delivery */}
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: "cod" })}
                        className={`p-3 rounded-2xl border text-left transition-all ${
                          formData.paymentMethod === "cod"
                            ? "bg-amber-400/10 border-amber-400 text-white shadow-md"
                            : "bg-stone-950 border-white/10 text-stone-400 hover:border-white/20"
                        }`}
                      >
                        <Banknote className="w-4 h-4 text-amber-400 mb-1.5" />
                        <div className="text-xs font-bold text-white">Pay On Delivery</div>
                        <div className="text-[10px] text-stone-400">Accra & Kumasi</div>
                      </button>
                    </div>

                    {/* MoMo Network Selector */}
                    {formData.paymentMethod === "momo" && (
                      <div className="p-4 bg-stone-950 rounded-2xl border border-white/10 space-y-3 animate-in fade-in duration-200">
                        <div className="flex items-center gap-3">
                          <label className="text-xs text-stone-300 font-medium">Network:</label>
                          <div className="flex gap-2">
                            {(["mtn", "telecel", "at"] as const).map(net => (
                              <button
                                type="button"
                                key={net}
                                onClick={() => setFormData({ ...formData, momoNetwork: net })}
                                className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                                  formData.momoNetwork === net
                                    ? "bg-white text-black shadow-sm"
                                    : "bg-stone-900 text-stone-400 border border-white/10"
                                }`}
                              >
                                {net === "mtn" ? "MTN MoMo" : net === "telecel" ? "Telecel Cash" : "AT Money"}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-stone-300 mb-1">
                            MoMo Account Number
                          </label>
                          <input
                            type="tel"
                            placeholder="024 XXX XXXX"
                            value={formData.momoNumber}
                            onChange={(e) => setFormData({ ...formData, momoNumber: e.target.value })}
                            className="w-full bg-stone-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>
                    )}

                  </div>

                </div>

                {/* Right: Order Summary */}
                <div className="md:col-span-5 space-y-5">
                  <div className="bg-stone-950 p-5 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-sm font-serif text-white uppercase tracking-wider">
                      Order Summary ({cart.length} items)
                    </h3>

                    {/* Cart Items List */}
                    <div className="max-h-48 overflow-y-auto space-y-3 divide-y divide-white/5 pr-1">
                      {cart.map((item, i) => (
                        <div key={i} className="pt-2 flex items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img 
                              src={item.product.image} 
                              alt={item.product.name} 
                              className="w-10 h-10 rounded-xl object-cover bg-stone-900 border border-white/5 shrink-0" 
                            />
                            <div className="truncate">
                              <div className="font-serif text-white truncate">{item.product.name}</div>
                              <div className="text-[11px] text-stone-400">Size: {item.selectedSize} × {item.quantity}</div>
                            </div>
                          </div>
                          <span className="font-serif text-amber-400 shrink-0">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Totals Breakdown */}
                    <div className="space-y-2 pt-3 border-t border-white/10 text-xs">
                      <div className="flex justify-between text-stone-400">
                        <span>Subtotal</span>
                        <span className="font-serif text-white">{formatPrice(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-stone-400">
                        <span>Nationwide Delivery</span>
                        <span>
                          {deliveryFee === 0 ? (
                            <span className="text-emerald-400 font-bold uppercase">Free</span>
                          ) : (
                            <span className="font-serif text-white">{formatPrice(deliveryFee)}</span>
                          )}
                        </span>
                      </div>
                      {promoDiscount > 0 && (
                        <div className="flex justify-between text-emerald-400">
                          <span>Discount Voucher</span>
                          <span className="font-serif">- {formatPrice(promoDiscount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-base font-medium text-white pt-2 border-t border-white/10">
                        <span>Total Payable</span>
                        <span className="text-amber-400 font-serif text-xl">
                          {formatPrice(cartTotal)}
                        </span>
                      </div>
                    </div>

                    {/* Place Order Button */}
                    <button
                      id="place-order-btn"
                      type="submit"
                      disabled={isSubmitting || cart.length === 0}
                      className="w-full py-4 rounded-full bg-white text-black hover:bg-stone-200 disabled:opacity-50 font-bold text-xs shadow-xl transition-all flex items-center justify-center gap-2 group active:scale-95"
                    >
                      {isSubmitting ? (
                        <span>Processing Order...</span>
                      ) : (
                        <>
                          <span>Place Order ({formatPrice(cartTotal)})</span>
                          <Sparkles className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="text-center text-[10px] text-stone-400">
                      By placing order, you agree to our 7-day size guarantee.
                    </div>
                  </div>
                </div>

              </div>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
