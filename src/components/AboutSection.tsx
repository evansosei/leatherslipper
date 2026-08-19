import React from "react";
import { 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  MapPin,
  ArrowRight
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import craftsmanshipImg from "../assets/images/gladiator_sandals_1787125772695.jpg";

export const AboutSection: React.FC = () => {
  const { scrollToShop } = useShop();

  return (
    <section id="about-section" className="py-16 md:py-24 bg-[#0a0a0a] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Professional Footwear Showcase Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden bg-stone-900 border border-white/10 p-2 shadow-2xl group">
              <img
                src={craftsmanshipImg}
                alt="Osei Slippers Handcrafted Ghanaian Leather"
                className="w-full h-96 sm:h-[440px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-stone-950/95 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Ghanaian Craftsmanship
                  </h4>
                  <p className="text-[11px] text-stone-400">
                    Hand-stitched leather & ergonomic foam engineering
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Narrative & Mission */}
          <div className="lg:col-span-7 space-y-6">
            
            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase block">
              ★ Made For Modern Ghana & Beyond
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight">
              About <span className="text-amber-400 italic">Osei Slippers</span>
            </h2>

            {/* Core exact user-mandated text */}
            <div className="p-5 rounded-2xl bg-stone-900 border-l-4 border-amber-400 border-y border-r border-white/5">
              <p className="text-base sm:text-lg text-stone-200 font-serif italic leading-relaxed">
                “At Osei Slippers, we believe comfort and style should go hand in hand. We provide quality, stylish and affordable slippers designed to make every step more comfortable.”
              </p>
            </div>

            <p className="text-sm text-stone-400 leading-relaxed">
              Founded with a passion for elevated footwear, Osei Slippers bridges the gap between luxury aesthetics and everyday affordability. Whether you're dressing up in classic Kente or smart casual wear, heading to lectures, or unwinding at home, our footwear provides the anatomical balance and cushioning you deserve.
            </p>

            {/* Bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-xs text-stone-300">
              <div className="flex items-center gap-2.5 bg-stone-900/80 p-3 rounded-2xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Pressure-relieving arch support</span>
              </div>
              <div className="flex items-center gap-2.5 bg-stone-900/80 p-3 rounded-2xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Non-slip tropical weather outsoles</span>
              </div>
              <div className="flex items-center gap-2.5 bg-stone-900/80 p-3 rounded-2xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tested durability for everyday wear</span>
              </div>
              <div className="flex items-center gap-2.5 bg-stone-900/80 p-3 rounded-2xl border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Affordable luxury: GH₵149.99–GH₵249.99</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToShop}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-bold text-xs hover:bg-stone-200 transition-colors shadow-lg active:scale-95 group"
              >
                <span>Browse The Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
