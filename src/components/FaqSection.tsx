import React, { useState } from "react";
import { ChevronDown, HelpCircle, Phone, Sparkles, MessageCircle } from "lucide-react";
import { FaqItem } from "../types";

const FAQ_DATA: FaqItem[] = [
  {
    category: "delivery",
    question: "How fast is delivery across Accra and other regions in Ghana?",
    answer: "In Greater Accra (East Legon, Osu, Spintex, Tema, Madina, etc.), we offer same-day express delivery or next-day delivery. For Ashanti Region (Kumasi), Central (Cape Coast), Western (Takoradi), and Northern regions (Tamale, Sunyani), parcels arrive via VIP/STC or dedicated express courier within 24 to 48 hours."
  },
  {
    category: "sizing",
    question: "What if the slippers do not fit my feet properly?",
    answer: "We provide an easy, stress-free 7-day size exchange policy. If your pair is slightly tight or loose, simply notify our dispatch team on WhatsApp (+233 54 541 9320), and our rider will swap it for your exact size in pristine condition."
  },
  {
    category: "payment",
    question: "Which payment options do you support?",
    answer: "We support MTN Mobile Money (MoMo), Telecel Cash, AT Money, Debit/Credit Cards (Visa, Mastercard), as well as Cash on Delivery for orders within Accra and selected areas of Kumasi."
  },
  {
    category: "care",
    question: "Are Osei Slippers genuine leather and water-resistant?",
    answer: "Yes! Our premium and executive collections are handcrafted from 100% genuine Ghanaian full-grain leather, treated with protective oils. While leather shouldn't be soaked in deep water, our beach and casual collections use waterproof EVA cloud foam designed for rain and wet tiles."
  },
  {
    category: "care",
    question: "Can I place custom or bulk orders for weddings and events?",
    answer: "Absolutely. We craft custom groomsmen sets, traditional kente/leather combinations, and matching slippers for family gatherings and corporate gifting. Reach out directly via WhatsApp for custom sizing and bulk discounts."
  }
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-stone-400 max-w-xl mx-auto">
            Everything you need to know about ordering, delivery speeds across Ghana, payments, and our handcrafted leather guarantee.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-stone-900 border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-serif text-white pr-2">
                    {faq.question}
                  </span>
                  <div className={`w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-stone-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-amber-400 bg-amber-400/10" : ""
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-stone-400 border-t border-white/5 pt-3 leading-relaxed animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Contact CTA */}
        <div className="mt-10 p-6 rounded-3xl bg-stone-900 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-base font-serif text-white">
              Have another question not listed here?
            </h4>
            <p className="text-xs text-stone-400">
              Our customer happiness team in Accra is available 7 days a week.
            </p>
          </div>

          <a
            href="https://wa.me/233545419320?text=Hello%20Osei%20Slippers,%20I%20have%20a%20question%20about%20your%20products."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-white text-black hover:bg-stone-200 font-semibold text-xs flex items-center gap-2 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
