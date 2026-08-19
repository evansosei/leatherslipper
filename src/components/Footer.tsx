import React from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  MessageCircle,
  Instagram,
  Facebook,
  Music2, // For TikTok
  ArrowUp
} from "lucide-react";
import { useShop } from "../context/ShopContext";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenFaq?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { scrollToShop, setIsOrderTrackingOpen, setIsSizeGuideOpen } = useShop();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact-section" className="bg-[#0a0a0a] text-stone-300 border-t border-white/10 pt-16 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand & Tagline (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold text-sm shadow-md">
                O
              </div>
              <span className="font-serif italic font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
                OSEI <span className="text-amber-400 font-normal">SLIPPERS</span>
              </span>
            </div>

            <p className="text-sm font-serif italic text-amber-400">
              Step Into Comfort. Walk With Confidence.
            </p>

            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              Discover stylish, comfortable and affordable slippers and slides designed for everyday life. Handcrafted with pride, delivered throughout Ghana.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-stone-400 hover:text-black hover:bg-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-stone-400 hover:text-black hover:bg-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-stone-400 hover:text-black hover:bg-white transition-all"
              >
                <Music2 className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/233545419320?text=Hello%20Osei%20Slippers%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20products."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-stone-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate("hero")}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("shop-section")}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Shop Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("categories-section")}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("about-section")}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("reviews-section")}
                  className="text-stone-400 hover:text-white transition-colors"
                >
                  Customer Reviews
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => setIsOrderTrackingOpen(true)}
                  className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-medium transition-colors"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>Track Your Delivery Order</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="flex items-center gap-1.5 text-stone-400 hover:text-white transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Size Fit Guide & 7-Day Exchange</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("faq-section")}
                  className="text-stone-400 hover:text-white transition-colors text-left"
                >
                  Frequently Asked Questions (FAQ)
                </button>
              </li>
              <li>
                <span>Authentic Ghanaian Cedi (GH₵)</span>
              </li>
              <li>
                <span>Privacy Policy & Customer Security</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href="tel:+233545419320"
                className="flex items-center gap-2.5 text-stone-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>+233 54 541 9320</span>
              </a>

              <a
                href="mailto:info@oseislippers.com"
                className="flex items-center gap-2.5 text-stone-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>info@oseislippers.com</span>
              </a>

              <div className="flex items-center gap-2.5 text-stone-300">
                <div className="w-7 h-7 rounded-full bg-stone-900 border border-white/10 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span>Accra & Kumasi, Ghana</span>
              </div>

              {/* Supported payment badges */}
              <div className="pt-2">
                <span className="text-[10px] text-stone-500 uppercase tracking-wider block mb-1.5 font-bold">
                  Accepted Payments:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[10px] bg-amber-400/10 text-amber-400 px-2.5 py-0.5 rounded-full border border-amber-400/20 font-bold">
                    MTN MoMo
                  </span>
                  <span className="text-[10px] bg-red-400/10 text-red-400 px-2.5 py-0.5 rounded-full border border-red-400/20 font-bold">
                    Telecel Cash
                  </span>
                  <span className="text-[10px] bg-blue-400/10 text-blue-400 px-2.5 py-0.5 rounded-full border border-blue-400/20 font-bold">
                    AT Money
                  </span>
                  <span className="text-[10px] bg-stone-900 text-stone-300 px-2.5 py-0.5 rounded-full border border-white/10 font-bold">
                    Card / COD
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Osei Slippers. All rights reserved. Made for Ghana.</p>

          <div className="flex items-center gap-4">
            <span className="text-amber-400 font-medium">All prices in GH₵ (Ghanaian Cedi)</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-white border border-white/10 transition-colors flex items-center gap-1"
              aria-label="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
