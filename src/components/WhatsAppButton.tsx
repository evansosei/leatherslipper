import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultMessage = encodeURIComponent(
    "Hello Osei Slippers, I would like to make an enquiry about your products."
  );

  const whatsappUrl = `https://wa.me/233545419320?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3">
      {/* Floating Tooltip Callout */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 bg-stone-900 border border-white/10 text-stone-100 text-xs py-2 px-3.5 rounded-full shadow-2xl animate-in slide-in-from-right-4 duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Chat with us on <strong className="text-white">WhatsApp</strong></span>
          <button 
            onClick={() => setShowTooltip(false)}
            className="text-stone-400 hover:text-white ml-1"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Pulsing Floating Button */}
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Osei Slippers on WhatsApp"
        className="relative group p-3 sm:p-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold shadow-2xl shadow-emerald-500/20 transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center"
      >
        {/* Radar Pulse Effect */}
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50 pointer-events-none" />

        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-stone-950 fill-stone-950" />
      </a>
    </div>
  );
};
