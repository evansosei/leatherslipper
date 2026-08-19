import React, { useState } from "react";
import { Send, Sparkles, CheckCircle2, Mail } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Newsletter: React.FC = () => {
  const { addToast } = useShop();
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubscribed(true);
    addToast("Subscribed!", "Welcome to Osei Slippers VIP list. Check your inbox for your 10% code!", "success");
  };

  return (
    <section className="py-16 md:py-20 bg-[#0a0a0a] border-t border-white/10 relative overflow-hidden">
      {/* Glow elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        
        <span className="text-amber-400 text-xs font-bold tracking-widest uppercase block">
          ★ Exclusive VIP Circle
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight">
          Stay In Step With Us
        </h2>

        <p className="text-sm sm:text-base text-stone-400 max-w-xl mx-auto leading-relaxed">
          Subscribe to receive new product updates, special offers and exclusive discounts. Get an instant 10% coupon code for your next order.
        </p>

        {isSubscribed ? (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 max-w-md mx-auto flex items-center justify-center gap-3 text-emerald-400 text-sm font-semibold animate-in zoom-in-95 duration-200">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>You're subscribed! Use code <strong className="font-mono text-white underline">OSEI10</strong> at checkout.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-stone-500 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-stone-900 border border-white/10 rounded-full pl-11 pr-4 py-3.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-white"
              />
            </div>
            <button
              id="newsletter-subscribe-btn"
              type="submit"
              className="px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs sm:text-sm hover:bg-stone-200 shadow-lg transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95"
            >
              <span>Subscribe</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="text-[11px] text-stone-500">
          No spam, ever. Unsubscribe at any time with one click.
        </div>

      </div>
    </section>
  );
};
