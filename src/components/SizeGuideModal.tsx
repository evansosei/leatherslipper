import React from "react";
import { X, Ruler, CheckCircle2 } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setIsSizeGuideOpen } = useShop();

  if (!isSizeGuideOpen) return null;

  const sizeChart = [
    { eu: "39", uk: "5.5", us: "6.5", cm: "24.5 cm", feet: "Small" },
    { eu: "40", uk: "6.5", us: "7.5", cm: "25.0 cm", feet: "Medium" },
    { eu: "41", uk: "7.0", us: "8.0", cm: "25.8 cm", feet: "Medium" },
    { eu: "42", uk: "8.0", us: "9.0", cm: "26.5 cm", feet: "Standard Men's" },
    { eu: "43", uk: "9.0", us: "10.0", cm: "27.3 cm", feet: "Large" },
    { eu: "44", uk: "9.5", us: "10.5", cm: "28.0 cm", feet: "Extra Large" },
    { eu: "45", uk: "10.5", us: "11.5", cm: "28.8 cm", feet: "Big & Wide" },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        id="size-guide-modal"
        className="w-full max-w-lg bg-stone-900 border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-amber-400">
              <Ruler className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-serif text-white">
                Footwear Size Guide
              </h3>
              <p className="text-[11px] text-stone-400">Standard EU / UK / US Slipper Conversions</p>
            </div>
          </div>

          <button
            onClick={() => setIsSizeGuideOpen(false)}
            className="p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sizing Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="bg-stone-950 text-amber-400 border-b border-white/10">
                <th className="py-2.5 px-3 font-semibold">EU Size</th>
                <th className="py-2.5 px-3 font-semibold">UK</th>
                <th className="py-2.5 px-3 font-semibold">US</th>
                <th className="py-2.5 px-3 font-semibold">Foot Length</th>
                <th className="py-2.5 px-3 font-semibold">Fit Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-stone-300">
              {sizeChart.map((row) => (
                <tr key={row.eu} className="hover:bg-stone-850/50 transition-colors">
                  <td className="py-2.5 px-3 font-serif text-white bg-amber-400/5">{row.eu}</td>
                  <td className="py-2.5 px-3">{row.uk}</td>
                  <td className="py-2.5 px-3">{row.us}</td>
                  <td className="py-2.5 px-3 font-mono">{row.cm}</td>
                  <td className="py-2.5 px-3 text-[11px] text-stone-400">{row.feet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tip Box */}
        <div className="p-3.5 bg-stone-950 rounded-2xl border border-white/5 space-y-1 text-xs text-stone-300">
          <div className="font-semibold text-amber-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" /> Sizing Tips
          </div>
          <p className="text-[11px] text-stone-400 leading-relaxed">
            If you have wider feet or a high instep, we recommend sizing up one size or choosing adjustable models like the <strong>Gold Coast Double-Buckle Slides</strong>. Free size exchange available within 7 days.
          </p>
        </div>

        <button
          onClick={() => setIsSizeGuideOpen(false)}
          className="w-full py-3 rounded-full bg-white text-black hover:bg-stone-200 font-bold text-xs shadow-md transition-colors"
        >
          Got It, Thanks
        </button>
      </div>
    </div>
  );
};
