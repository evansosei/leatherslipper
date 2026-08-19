import React, { useState, useEffect } from "react";
import { Sparkles, Timer, ArrowRight, Flame, ShieldAlert, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useShop } from "../context/ShopContext";
import valentinoBannerImg from "../assets/images/valentino_luxe_1787125885048.jpg";

export const PromoBanner: React.FC = () => {
  const { scrollToShop, setActiveCategory } = useShop();

  // Active countdown timer (e.g. 14 hours 28 mins 45 secs)
  const [timeLeft, setTimeLeft] = useState({
    hours: 14,
    minutes: 38,
    seconds: 42
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleShopDeals = () => {
    setActiveCategory("premium");
    scrollToShop();
  };

  return (
    <section id="promo-banner-section" className="py-12 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden border border-white/15 p-5 sm:p-8 lg:p-12 shadow-2xl bg-stone-950 group">
          
          {/* Background Image with Ambient Zoom & Depth */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.img
              src={valentinoBannerImg}
              alt="Luxury Buckle Slides Special Offer Banner"
              className="w-full h-full object-cover object-center filter brightness-60 contrast-115"
              referrerPolicy="no-referrer"
              initial={{ scale: 1 }}
              animate={{ 
                scale: [1, 1.06, 1.02, 1],
                x: [0, -10, 6, 0]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
            {/* Multi-stop dark gradient overlays for pristine readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/85 to-stone-950/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/70" />
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
          </div>

          {/* Subtle Ambient Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-8 space-y-3 sm:space-y-4 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-red-500/20 border border-red-500/40 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-md">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                <span className="text-red-300 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                  Limited Time Flash Deal
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
                Get up to <span className="text-amber-400 italic">20% OFF</span> Selected Luxury Slippers
              </h2>

              <p className="text-xs sm:text-base text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Upgrade your footwear rotation with our signature gold-buckle slides and designer leather mules. Use promo code <strong className="text-amber-400 font-mono bg-stone-950/90 px-1.5 py-0.5 rounded border border-amber-400/30">OSEI10</strong> at checkout for an extra GH₵20 discount.
              </p>

              {/* Countdown Clocks */}
              <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 pt-2">
                <div className="flex flex-col items-center bg-stone-950/90 backdrop-blur-sm border border-white/15 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl min-w-[2.8rem] sm:min-w-[3.5rem] shadow-lg">
                  <span className="text-base sm:text-lg font-bold text-white font-mono">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider text-stone-400">Hours</span>
                </div>
                <span className="text-stone-500 font-bold text-base sm:text-lg">:</span>
                <div className="flex flex-col items-center bg-stone-950/90 backdrop-blur-sm border border-white/15 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl min-w-[2.8rem] sm:min-w-[3.5rem] shadow-lg">
                  <span className="text-base sm:text-lg font-bold text-white font-mono">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider text-stone-400">Mins</span>
                </div>
                <span className="text-stone-500 font-bold text-base sm:text-lg">:</span>
                <div className="flex flex-col items-center bg-stone-950/90 backdrop-blur-sm border border-white/15 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl min-w-[2.8rem] sm:min-w-[3.5rem] shadow-lg">
                  <span className="text-base sm:text-lg font-bold text-amber-400 font-mono">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] sm:text-[9px] uppercase font-bold tracking-wider text-stone-400">Secs</span>
                </div>
              </div>

            </div>

            {/* Right Action */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center pt-2 lg:pt-0">
              <button
                id="promo-shop-deals-btn"
                onClick={handleShopDeals}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-white text-black font-bold text-xs sm:text-sm hover:bg-stone-200 transition-colors shadow-2xl flex items-center justify-center gap-2 group/btn transform active:scale-95"
              >
                <span>Shop Deals Now</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
              </button>
              <span className="text-[11px] sm:text-xs text-stone-300 mt-2 font-medium flex items-center gap-1.5">
                <Tag className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-amber-400" />
                Free express delivery over GH₵400
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
