import React from "react";
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Star, 
  Flame,
  CheckCircle2
} from "lucide-react";
import { motion } from "motion/react";
import { useShop } from "../context/ShopContext";
import wovenLeatherSlidesImg from "../assets/images/woven_leather_slides_1787125729474.jpg";

export const Hero: React.FC = () => {
  const { scrollToShop, openProductDetails, products } = useShop();

  // Highlighted hero product: The Golden Cross Woven Slides
  const heroProduct = products.find(p => p.id === "osei-001") || products[0];

  return (
    <section id="hero" className="relative overflow-hidden pt-2 pb-10 sm:pt-4 sm:pb-16 md:py-16 bg-[#0a0a0a]">
      {/* Subtle background ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-amber-500/10 blur-[100px] sm:blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Container Banner with Animated Background Image */}
        <div className="relative rounded-2xl sm:rounded-[2rem] overflow-hidden border border-white/15 p-4 sm:p-8 lg:p-14 shadow-2xl bg-stone-950">
          
          {/* Animated Hero Background Image */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <motion.img
              src={wovenLeatherSlidesImg}
              alt="Osei Slippers Handcrafted Luxury Background"
              className="w-full h-full object-cover object-center filter brightness-60 contrast-110"
              referrerPolicy="no-referrer"
              initial={{ scale: 1 }}
              animate={{ 
                scale: [1, 1.08, 1.04, 1],
                x: [0, -12, 8, 0],
                y: [0, -6, 4, 0]
              }}
              transition={{
                duration: 24,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
            {/* Multi-layered gradient overlays to guarantee pristine contrast and legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/80 to-stone-950/70" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/70" />
            <div className="absolute inset-0 bg-black/35 backdrop-blur-[1.5px]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center relative z-10">
            
            {/* Left Column: Headlines & Call to Actions Container */}
            <div className="lg:col-span-7 relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 p-4 sm:p-8 lg:p-10 shadow-2xl bg-stone-950/75 backdrop-blur-md group">
              
              {/* Subtle inner ambient glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4 sm:space-y-6 text-center lg:text-left">
                {/* Eyebrow */}
                <div className="flex items-center justify-center lg:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 text-amber-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase bg-amber-400/10 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full border border-amber-400/30 shadow-md">
                    ★ Premium Footwear • 2026 Collection
                  </span>
                </div>

                {/* Main Headline with Serif Elegance */}
                <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif leading-[1.15] text-white tracking-tight">
                  Step Into Comfort.<br />
                  <span className="italic text-stone-200">Walk With Confidence.</span>
                </h1>

                {/* Supporting Subtext */}
                <p className="text-stone-300 text-xs sm:text-base max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                  Discover stylish, comfortable and affordable slippers designed for everyday life. Handcrafted with precision, tailored for Ghanaian lifestyles, and delivered nationwide.
                </p>

                {/* CTA Buttons - High Contrast Sophisticated Dark Style */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 pt-1 sm:pt-2">
                  <button
                    id="hero-shop-now-btn"
                    onClick={scrollToShop}
                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-black font-bold text-xs sm:text-sm hover:bg-stone-200 transition-colors shadow-xl flex items-center justify-center gap-2 group/btn transform active:scale-95"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    id="hero-explore-collection-btn"
                    onClick={() => {
                      const el = document.getElementById("categories-section");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/25 bg-white/5 backdrop-blur-sm text-white font-bold text-xs sm:text-sm hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Explore Collection</span>
                  </button>
                </div>

                {/* Value Props & Trust Badges */}
                <div className="pt-4 sm:pt-6 border-t border-white/10 grid grid-cols-3 gap-2 sm:gap-6 text-left">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Truck className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-[11px] sm:text-sm font-semibold text-white">Nationwide</h4>
                      <p className="text-[10px] text-stone-400 hidden sm:block">Delivery in 24-48h</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                      <ShieldCheck className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                    </div>
                    <div>
                      <h4 className="text-[11px] sm:text-sm font-semibold text-white">Genuine</h4>
                      <p className="text-[10px] text-stone-400 hidden sm:block">Guaranteed quality</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Star className="w-3 sm:w-3.5 h-3 sm:h-3.5 fill-amber-400" />
                    </div>
                    <div>
                      <h4 className="text-[11px] sm:text-sm font-semibold text-white">4.9 / 5.0</h4>
                      <p className="text-[10px] text-stone-400 hidden sm:block">1,200+ buyers</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Hero Visual & Showcase Card */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              {/* Main Card */}
              <div className="relative rounded-3xl bg-stone-950/80 border border-white/10 p-4 sm:p-5 shadow-2xl overflow-hidden group w-full max-w-md">
                
                {/* Sale Badge */}
                <div className="absolute top-4 left-4 z-20 bg-amber-400 text-black text-[9px] font-black px-2.5 py-1 rounded uppercase tracking-wider shadow-md">
                  Sale 20% OFF
                </div>

                <div className="absolute top-4 right-4 z-20 bg-black/80 border border-white/10 px-2.5 py-1 rounded-full text-xs font-semibold text-amber-400 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> 4.9 (48)
                </div>

                {/* Slipper Image */}
                <div 
                  className="relative h-60 sm:h-72 w-full flex items-center justify-center my-3 overflow-hidden rounded-2xl cursor-pointer bg-gradient-to-br from-stone-800 to-stone-900"
                  onClick={() => openProductDetails(heroProduct)}
                >
                  <img
                    src={heroProduct.image}
                    alt={heroProduct.name}
                    className="w-full h-full object-cover rounded-2xl transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-60" />
                  
                  {/* Quick View Tag on Hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px] rounded-2xl">
                    <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full shadow-xl">
                      Click to View Details
                    </span>
                  </div>
                </div>

                {/* Bottom Details */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block">
                        {heroProduct.categoryName}
                      </span>
                      <h3 className="text-base font-medium text-white group-hover:text-amber-400 transition-colors truncate max-w-[200px]">
                        {heroProduct.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-stone-500 line-through">
                        GH₵{heroProduct.originalPrice?.toFixed(2)}
                      </div>
                      <div className="text-lg font-bold text-amber-400">
                        GH₵{heroProduct.price.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-stone-400 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>In Stock • Ready for dispatch across Ghana</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
