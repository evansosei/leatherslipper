import React from "react";
import { 
  Sparkles, 
  Tag, 
  Truck, 
  HeartHandshake, 
  CheckCircle2, 
  ShieldCheck 
} from "lucide-react";

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: "Quality Products",
      description: "Carefully selected slippers designed for comfort, anatomical footbed support, and lasting durability.",
      badge: "Premium Materials"
    },
    {
      icon: <Tag className="w-6 h-6 text-amber-400" />,
      title: "Affordable Prices",
      description: "Stylish footwear at prices customers can afford, mostly between GH₵149.99 and GH₵249.99.",
      badge: "Real Value"
    },
    {
      icon: <Truck className="w-6 h-6 text-amber-400" />,
      title: "Fast Delivery",
      description: "Reliable nationwide delivery across Ghana within 24-48 hours directly to your doorstep or station.",
      badge: "Nationwide Ghana"
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-amber-400" />,
      title: "Customer Satisfaction",
      description: "Our customers come first. Enjoy 7-day hassle-free size exchanges and direct WhatsApp support.",
      badge: "7-Day Exchange"
    }
  ];

  return (
    <section className="py-14 md:py-20 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            The Osei Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-white">
            Why Choose Osei Slippers
          </h2>
          <p className="text-sm text-stone-400">
            Engineered for superior arch support, all-day ease, and iconic Ghanaian style.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-stone-900 border border-white/5 hover:border-white/20 rounded-3xl p-6 flex flex-col justify-between space-y-4 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-black transition-all duration-300 text-amber-400">
                  {feat.icon}
                </div>

                <h3 className="text-base font-serif italic text-white group-hover:text-amber-400 transition-colors">
                  {feat.title}
                </h3>

                <p className="text-xs text-stone-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="pt-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-stone-950 px-2.5 py-1 rounded-full border border-white/10">
                  <CheckCircle2 className="w-3 h-3 text-amber-400" />
                  {feat.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
