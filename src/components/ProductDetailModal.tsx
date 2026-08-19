import React, { useState } from "react";
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  Check, 
  Truck, 
  RotateCcw, 
  ShieldCheck, 
  Ruler, 
  Send, 
  MessageCircle,
  ChevronRight,
  User,
  Zap
} from "lucide-react";
import { Product, Review } from "../types";
import { useShop } from "../context/ShopContext";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    formatPrice, 
    setIsCheckoutOpen,
    setIsSizeGuideOpen,
    addReviewToProduct,
    addToast 
  } = useShop();

  if (!product) return null;

  const [activeImage, setActiveImage] = useState<string>(product.galleryImages[0] || product.image);
  const [selectedSize, setSelectedSize] = useState<number>(product.sizes[1] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || "Standard");
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"details" | "specs" | "reviews">("details");

  // Reviews state (local so user can submit new reviews immediately)
  const [reviewsList, setReviewsList] = useState<Review[]>(product.reviews || []);
  const [newReviewName, setNewReviewName] = useState("");
  const [newReviewLocation, setNewReviewLocation] = useState("");
  const [newReviewComment, setNewReviewComment] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    onClose();
    setIsCheckoutOpen(true);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewComment.trim()) {
      addToast("Missing Fields", "Please enter your name and comment.", "warning");
      return;
    }

    const reviewData = {
      userName: newReviewName.trim(),
      userLocation: newReviewLocation.trim() || "Accra, Ghana",
      rating: newReviewRating,
      comment: newReviewComment.trim()
    };

    addReviewToProduct(product.id, reviewData);

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      userName: reviewData.userName,
      userLocation: reviewData.userLocation,
      rating: reviewData.rating,
      date: "Just now",
      comment: reviewData.comment,
      verifiedPurchase: true,
      helpfulCount: 0
    };

    setReviewsList(prev => [newReview, ...prev]);
    setNewReviewName("");
    setNewReviewLocation("");
    setNewReviewComment("");
    setShowReviewForm(false);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Osei Slippers, I would like to order/enquire about the ${product.name} (Size: ${selectedSize}, Color: ${selectedColor}, Price: ${formatPrice(product.price)}).`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        id="product-detail-modal"
        className="relative w-full max-w-4xl bg-stone-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="close-product-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-stone-950/80 border border-white/10 text-stone-300 hover:text-white hover:bg-stone-800 transition-colors shadow-lg"
          aria-label="Close product modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-7 md:p-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            
            {/* Left: Gallery Showcase */}
            <div className="space-y-4">
              
              {/* Main Large Image */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-stone-950 border border-white/10 group">
                <img
                  src={activeImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Discount Badge */}
                {product.discountPercent && (
                  <div className="absolute top-3 left-3 bg-amber-400 text-black font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {product.discountPercent}% OFF
                  </div>
                )}
              </div>

              {/* Thumbnails switcher */}
              {product.galleryImages.length > 1 && (
                <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-none">
                  {product.galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        activeImage === img
                          ? "border-amber-400 scale-105 shadow-md"
                          : "border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={`Thumbnail ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Value Props under image */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-2">
                <div className="bg-stone-950 border border-white/5 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl flex items-center gap-2 text-[11px] sm:text-xs text-stone-300">
                  <Truck className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>24-48h Delivery across Ghana</span>
                </div>
                <div className="bg-stone-950 border border-white/5 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl flex items-center gap-2 text-[11px] sm:text-xs text-stone-300">
                  <RotateCcw className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>7-Day Size Exchange</span>
                </div>
              </div>

            </div>

            {/* Right: Product Details & Purchase Form */}
            <div className="space-y-5 sm:space-y-6 flex flex-col justify-between">
              
              <div className="space-y-3.5 sm:space-y-4">
                
                {/* Category & Rating */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] sm:text-xs uppercase font-bold tracking-widest text-amber-400">
                    {product.categoryName}
                  </span>
                  <div className="flex items-center gap-1 bg-stone-950 px-2.5 sm:px-3 py-1 rounded-full border border-white/10 text-xs">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold text-white">{product.rating}</span>
                    <span className="text-stone-500">({reviewsList.length} reviews)</span>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-serif text-white leading-tight">
                  {product.name}
                </h1>

                {/* Price Display */}
                <div className="flex items-baseline gap-2.5 sm:gap-3 flex-wrap">
                  <span className="text-2xl sm:text-3xl font-serif text-amber-400">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs sm:text-sm text-stone-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  {product.discountPercent && (
                    <span className="text-[10px] sm:text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      Save {formatPrice(product.originalPrice! - product.price)}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                  {product.description}
                </p>

                {/* Color Selector */}
                {product.colors && product.colors.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-stone-300 uppercase tracking-wider">
                        Color: <strong className="text-white font-semibold">{selectedColor}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {product.colors.map(color => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={`group relative flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium transition-all ${
                            selectedColor === color.name
                              ? "border-amber-400 bg-amber-400/10 text-amber-300 shadow-sm"
                              : "border-white/10 bg-stone-950 text-stone-400 hover:border-white/20"
                          }`}
                        >
                          <span 
                            className="w-3 h-3 rounded-full border border-white/20 shadow-inner shrink-0" 
                            style={{ backgroundColor: color.hex }}
                          />
                          <span>{color.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selector */}
                <div className="space-y-2 pt-1 sm:pt-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-stone-300 uppercase tracking-wider">
                      Select Size (EU): <strong className="text-amber-400 font-semibold">{selectedSize}</strong>
                    </span>
                    <button
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-stone-400 hover:text-white flex items-center gap-1 font-medium transition-colors text-xs"
                    >
                      <Ruler className="w-3 h-3" /> Size Guide
                    </button>
                  </div>

                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`h-10 sm:h-11 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                          selectedSize === size
                            ? "bg-white text-black border-white scale-105"
                            : "bg-stone-950 border-white/10 text-stone-300 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Stock */}
                <div className="flex items-center justify-between pt-1 sm:pt-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-stone-400 uppercase tracking-wider">Qty</span>
                    <div className="flex items-center bg-stone-950 border border-white/10 rounded-full overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3.5 py-1.5 text-stone-300 hover:text-white hover:bg-stone-800 text-sm font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-white min-w-[1.8rem] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3.5 py-1.5 text-stone-300 hover:text-white hover:bg-stone-800 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-[11px] sm:text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
                    <ShieldCheck className="w-4 h-4" /> {product.stock} pairs available
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-3 sm:pt-4 border-t border-white/10">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {/* Add to Cart */}
                  <button
                    id="modal-add-to-cart-btn"
                    onClick={handleAddToCart}
                    className="w-full py-3 sm:py-3.5 px-4 rounded-full bg-white text-black font-bold text-xs hover:bg-stone-200 shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-95"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  {/* Buy Now (Direct Checkout) */}
                  <button
                    id="modal-buy-now-btn"
                    onClick={handleBuyNow}
                    className="w-full py-3 sm:py-3.5 px-4 rounded-full bg-stone-800 hover:bg-stone-700 border border-white/10 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 active:scale-95"
                  >
                    <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span>Buy Now</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {/* Wishlist Toggle */}
                  <button
                    id="modal-wishlist-toggle-btn"
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex-1 py-2 sm:py-2.5 px-3 rounded-full border text-xs font-medium flex items-center justify-center gap-2 transition-colors ${
                      isFavorited
                        ? "bg-rose-500/15 border-rose-500/50 text-rose-400"
                        : "bg-stone-950 border-white/10 text-stone-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorited ? "fill-rose-500 text-rose-500" : ""}`} />
                    <span>{isFavorited ? "In Wishlist" : "Wishlist"}</span>
                  </button>

                  {/* Order via WhatsApp */}
                  <a
                    href={`https://wa.me/233545419320?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 sm:py-2.5 px-3 rounded-full bg-stone-950 hover:bg-stone-800 border border-emerald-500/40 text-emerald-400 text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Order</span>
                  </a>
                </div>

              </div>

            </div>

          </div>

          {/* Bottom Tabs: Details, Specs, Customer Reviews */}
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10">
            
            <div className="flex items-center gap-4 sm:gap-6 border-b border-white/10 pb-3 text-xs sm:text-sm font-serif overflow-x-auto whitespace-nowrap scrollbar-none">
              <button
                onClick={() => setActiveTab("details")}
                className={`pb-2 transition-colors relative shrink-0 ${
                  activeTab === "details" ? "text-amber-400 italic font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
              >
                Materials & Care
                {activeTab === "details" && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-400 rounded-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("specs")}
                className={`pb-2 transition-colors relative shrink-0 ${
                  activeTab === "specs" ? "text-amber-400 italic font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
              >
                Delivery & Guarantee
                {activeTab === "specs" && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-400 rounded-full" />
                )}
              </button>
              <button
                onClick={() => setActiveTab("reviews")}
                className={`pb-2 transition-colors relative flex items-center gap-1.5 shrink-0 ${
                  activeTab === "reviews" ? "text-amber-400 italic font-bold" : "text-stone-400 hover:text-stone-200"
                }`}
              >
                Customer Reviews ({reviewsList.length})
                {activeTab === "reviews" && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-400 rounded-full" />
                )}
              </button>
            </div>

            {/* Tab Contents */}
            <div className="pt-5">
              {activeTab === "details" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-stone-300">
                  <div className="space-y-2">
                    <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Premium Materials</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-stone-400">
                      {product.materials.map((m, i) => (
                        <li key={i}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">Care Instructions</h4>
                    <ul className="space-y-1.5 list-disc list-inside text-stone-400">
                      {product.careInstructions.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === "specs" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-stone-300">
                  <div className="bg-stone-950 p-4 rounded-2xl border border-white/5 space-y-1">
                    <h4 className="font-bold text-amber-400">Greater Accra</h4>
                    <p className="text-stone-400">Delivered within 24 hours directly to your home or office via motorbike dispatch.</p>
                  </div>
                  <div className="bg-stone-950 p-4 rounded-2xl border border-white/5 space-y-1">
                    <h4 className="font-bold text-amber-400">Other Regions (Kumasi, Takoradi, etc.)</h4>
                    <p className="text-stone-400">2-3 business days via VIP / OA Express Courier station pickup or door delivery.</p>
                  </div>
                  <div className="bg-stone-950 p-4 rounded-2xl border border-white/5 space-y-1">
                    <h4 className="font-bold text-amber-400">Size Fit Guarantee</h4>
                    <p className="text-stone-400">If the size doesn't feel 100% perfect, swap it within 7 days hassle-free.</p>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div className="space-y-6">
                  {/* Reviews Summary & Write Review CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-stone-950 p-4 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl font-serif text-amber-400">
                        {product.rating}
                      </div>
                      <div>
                        <div className="flex items-center text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400" />
                          ))}
                        </div>
                        <div className="text-xs text-stone-400">Based on {reviewsList.length} verified reviews</div>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="px-4 py-2 bg-stone-900 hover:bg-stone-800 border border-white/10 text-white rounded-full text-xs font-bold transition-colors"
                    >
                      {showReviewForm ? "Cancel Review" : "Write a Review"}
                    </button>
                  </div>

                  {/* Interactive Review Form */}
                  {showReviewForm && (
                    <form onSubmit={handleAddReview} className="bg-stone-950 p-5 rounded-2xl border border-white/10 space-y-4 animate-in fade-in duration-200">
                      <h4 className="text-sm font-serif italic text-white">Share Your Review for {product.name}</h4>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-stone-400">Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setNewReviewRating(star)}
                              className="p-1"
                            >
                              <Star className={`w-5 h-5 ${star <= newReviewRating ? "fill-amber-400 text-amber-400" : "text-stone-700"}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Your Full Name (e.g. Kwame Mensah)"
                          value={newReviewName}
                          onChange={(e) => setNewReviewName(e.target.value)}
                          className="bg-stone-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white"
                          required
                        />
                        <input
                          type="text"
                          placeholder="Your Location in Ghana (e.g. Kumasi, Ashanti)"
                          value={newReviewLocation}
                          onChange={(e) => setNewReviewLocation(e.target.value)}
                          className="bg-stone-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white"
                        />
                      </div>

                      <textarea
                        rows={3}
                        placeholder="Write your feedback about comfort, fit, materials..."
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        className="w-full bg-stone-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-white"
                        required
                      />

                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-white text-black font-bold text-xs rounded-full shadow-md hover:bg-stone-200 transition-colors flex items-center gap-2"
                      >
                        <Send className="w-3.5 h-3.5" /> Submit Review
                      </button>
                    </form>
                  )}

                  {/* Reviews List */}
                  <div className="space-y-3">
                    {reviewsList.map((rev) => (
                      <div key={rev.id} className="bg-stone-950 p-4 rounded-2xl border border-white/5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-xs">
                              {rev.userName.charAt(0)}
                            </div>
                            <div>
                              <div className="font-bold text-white flex items-center gap-1.5">
                                {rev.userName}
                                {rev.verifiedPurchase && (
                                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded font-normal">
                                    Verified Buyer
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-stone-500">{rev.userLocation} • {rev.date}</div>
                            </div>
                          </div>

                          <div className="flex items-center text-amber-400">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400" />
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-stone-300 leading-relaxed font-serif italic">
                          “{rev.comment}”
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
