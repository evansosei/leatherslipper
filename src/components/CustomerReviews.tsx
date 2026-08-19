import React, { useState } from "react";
import { 
  Star, 
  MessageSquare, 
  CheckCircle2, 
  Send, 
  ThumbsUp, 
  Sparkles,
  Quote
} from "lucide-react";
import { TESTIMONIALS, Testimonial } from "../data/testimonials";
import { useShop } from "../context/ShopContext";

export const CustomerReviews: React.FC = () => {
  const { addToast } = useShop();
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [productName, setProductName] = useState("Premium Leather Slides");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;

    const newTestimonial: Testimonial = {
      id: `t-${Date.now()}`,
      name: name.trim(),
      location: location.trim() || "Accra, Ghana",
      productName,
      quote: quote.trim(),
      rating,
      verified: true,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
    };

    setTestimonials([newTestimonial, ...testimonials]);
    setName("");
    setLocation("");
    setQuote("");
    setShowSubmitModal(false);
    addToast("Review Posted!", "Thank you for supporting Osei Slippers!", "success");
  };

  return (
    <section id="reviews-section" className="py-16 md:py-24 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase block mb-1">
              ★ Customer Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
              Loved Across Ghana
            </h2>
          </div>
          
          <button
            onClick={() => setShowSubmitModal(true)}
            className="self-start md:self-auto px-6 py-2.5 rounded-full bg-white text-black text-xs font-bold hover:bg-stone-200 transition-colors shadow-md flex items-center gap-2"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Leave a Review</span>
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-stone-900 border border-white/5 hover:border-white/20 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-all duration-300 relative group"
            >
              <div className="space-y-3">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Quote */}
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-serif italic">
                  “{t.quote}”
                </p>
              </div>

              {/* Reviewer Info */}
              <div className="pt-3 border-t border-white/5 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-medium text-white flex items-center gap-1 truncate">
                    {t.name}
                    {t.verified && (
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    )}
                  </h4>
                  <p className="text-[11px] text-stone-500 truncate">{t.location}</p>
                  <p className="text-[10px] text-amber-400/90 font-medium truncate">{t.productName}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Review Submission Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-stone-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4 animate-in fade-in duration-200">
              
              <div className="flex items-center justify-between">
                <h3 className="text-base font-serif italic text-white">
                  Write a Customer Review
                </h3>
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Your Rating</label>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1"
                      >
                        <Star className={`w-5 h-5 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-stone-700"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kwame Mensah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-950 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Location in Ghana *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kumasi, Ashanti"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-stone-950 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Slipper Model</label>
                  <input
                    type="text"
                    placeholder="e.g. Premium Leather Slides"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="w-full bg-stone-950 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Your Review *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about the comfort, design, and delivery experience..."
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    className="w-full bg-stone-950 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="flex-1 py-2.5 rounded-full bg-stone-800 text-stone-300 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-full bg-white text-black font-bold hover:bg-stone-200 transition-colors shadow-lg"
                  >
                    Post Review
                  </button>
                </div>
              </form>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
