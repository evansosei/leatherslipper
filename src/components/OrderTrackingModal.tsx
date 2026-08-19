import React, { useState, useEffect } from "react";
import { 
  X, 
  Search, 
  Package, 
  CheckCircle2, 
  Clock, 
  Truck, 
  MapPin, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  Sparkles, 
  AlertCircle,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { useShop } from "../context/ShopContext";
import { PlacedOrder } from "../types";

export const OrderTrackingModal: React.FC = () => {
  const { 
    isOrderTrackingOpen, 
    setIsOrderTrackingOpen, 
    lastPlacedOrder, 
    findOrderByQuery, 
    ordersHistory,
    formatPrice 
  } = useShop();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeOrder, setActiveOrder] = useState<PlacedOrder | null>(null);
  const [searchError, setSearchError] = useState(false);

  // Default to last placed order if available when opened
  useEffect(() => {
    if (isOrderTrackingOpen) {
      if (lastPlacedOrder) {
        setActiveOrder(lastPlacedOrder);
        setSearchQuery(lastPlacedOrder.orderId);
      } else if (ordersHistory.length > 0) {
        setActiveOrder(ordersHistory[0]);
        setSearchQuery(ordersHistory[0].orderId);
      } else {
        // Fallback sample demo order so user can preview tracking immediately
        const demoOrder: PlacedOrder = {
          orderId: "OS-78241",
          items: [],
          subtotal: 189.99,
          deliveryFee: 0,
          discount: 0,
          total: 189.99,
          customerInfo: {
            fullName: "Kwame Mensah",
            phoneNumber: "+233 24 123 4567",
            email: "kwame@example.com",
            deliveryAddress: "Plot 14, Ring Road Central",
            city: "Accra",
            region: "Greater Accra",
            paymentMethod: "momo",
            momoNetwork: "mtn"
          },
          createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
          status: "out_for_delivery"
        };
        setActiveOrder(demoOrder);
        setSearchQuery("OS-78241");
      }
      setSearchError(false);
    }
  }, [isOrderTrackingOpen, lastPlacedOrder, ordersHistory]);

  if (!isOrderTrackingOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const found = findOrderByQuery(searchQuery);
    if (found) {
      setActiveOrder(found);
      setSearchError(false);
    } else {
      // If it matches our demo order
      if (searchQuery.trim().toUpperCase() === "OS-78241" || searchQuery.trim() === "78241") {
        setSearchError(false);
      } else {
        setSearchError(true);
      }
    }
  };

  const steps = [
    {
      title: "Order Placed & Confirmed",
      desc: "Payment verified & entered into Accra workshop queue",
      date: "Today, 09:30 AM",
      isCompleted: true,
      icon: CheckCircle2
    },
    {
      title: "Handcrafted Quality Inspection",
      desc: "Sole cushioning, leather buffing, & stitch check complete",
      date: "Today, 11:15 AM",
      isCompleted: true,
      icon: Sparkles
    },
    {
      title: "Eco Dustbag & Box Packaging",
      desc: "Secured with signature Osei authenticity card",
      date: "Today, 01:00 PM",
      isCompleted: true,
      icon: Package
    },
    {
      title: "Out for Dispatch (Rider Assigned)",
      desc: "En route via express courier to destination address",
      date: "Est. 03:30 PM - 05:00 PM",
      isCompleted: activeOrder?.status === "out_for_delivery" || activeOrder?.status === "delivered",
      isCurrent: activeOrder?.status === "out_for_delivery",
      icon: Truck
    },
    {
      title: "Delivered to Customer",
      desc: "Package handed over with satisfaction check",
      date: "Expected by Evening",
      isCompleted: activeOrder?.status === "delivered",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      
      <div 
        id="order-tracking-modal"
        className="w-full max-w-2xl bg-stone-900 border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-8 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between bg-stone-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-serif text-white">
                Track Slipper Delivery
              </h2>
              <p className="text-xs text-stone-400">
                Live dispatch & milestone tracking across Ghana
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOrderTrackingOpen(false)}
            className="p-2 text-stone-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Order ID (e.g. OS-78241) or Ghana Phone Number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-950 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-400/50"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-white text-black font-semibold text-xs rounded-full hover:bg-stone-200 transition-colors shrink-0"
            >
              Track
            </button>
          </form>

          {searchError && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>No order found matching "{searchQuery}". Please check your order reference or phone number.</span>
            </div>
          )}

          {/* Active Order Overview */}
          {activeOrder && (
            <div className="space-y-6">
              {/* Order Banner */}
              <div className="p-4 rounded-2xl bg-stone-950 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-serif text-stone-400">Order Reference</span>
                    <span className="text-xs font-mono font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                      {activeOrder.orderId}
                    </span>
                  </div>
                  <h3 className="text-sm font-serif text-white">
                    Recipient: {activeOrder.customerInfo.fullName}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{activeOrder.customerInfo.deliveryAddress}, {activeOrder.customerInfo.city} ({activeOrder.customerInfo.region})</span>
                  </div>
                </div>

                <div className="sm:text-right border-t sm:border-t-0 border-white/5 pt-2 sm:pt-0">
                  <span className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold block">
                    Status
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Out for Delivery
                  </span>
                </div>
              </div>

              {/* Milestones Progress Timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-serif uppercase tracking-wider text-stone-400 flex items-center justify-between">
                  <span>Shipment Timeline</span>
                  <span className="text-amber-400 lowercase italic">updated 12 mins ago</span>
                </h4>

                <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2.5 before:bottom-2.5 before:w-0.5 before:bg-white/10">
                  {steps.map((step, idx) => {
                    const IconComponent = step.icon;
                    return (
                      <div key={idx} className="relative flex items-start gap-4">
                        {/* Dot indicator */}
                        <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                          step.isCompleted
                            ? "bg-amber-400 text-black border-amber-400 shadow-md shadow-amber-400/20"
                            : step.isCurrent
                            ? "bg-stone-900 text-amber-400 border-amber-400 animate-pulse"
                            : "bg-stone-950 text-stone-600 border-white/10"
                        }`}>
                          <IconComponent className="w-3 h-3" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className={`text-xs sm:text-sm font-serif ${step.isCompleted || step.isCurrent ? "text-white" : "text-stone-500"}`}>
                              {step.title}
                            </h5>
                            <span className="text-[10px] text-stone-400 font-mono shrink-0">
                              {step.date}
                            </span>
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dispatch Rider Card */}
              <div className="p-4 rounded-2xl bg-stone-950 border border-white/5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-800 border border-white/10 flex items-center justify-center text-stone-300 font-serif font-bold text-sm">
                    KA
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold block">
                      Assigned Courier Rider
                    </span>
                    <h5 className="text-xs sm:text-sm font-serif text-white">
                      Kofi Adams (Express Dispatch Ghana)
                    </h5>
                    <p className="text-[11px] text-stone-400">
                      Vehicle: Express Motorbike • GH-8924-23
                    </p>
                  </div>
                </div>

                <a
                  href="tel:+233545419320"
                  className="px-3.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-white rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <Phone className="w-3 h-3 text-amber-400" />
                  <span>Call Driver</span>
                </a>
              </div>
            </div>
          )}

          {/* Need help footer */}
          <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Questions about delivery? WhatsApp support is active 24/7.</span>
            </span>
            <a
              href="https://wa.me/233545419320?text=Hello%20Osei%20Slippers,%20I%20am%20enquiring%20about%20my%20order%20delivery."
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:underline flex items-center gap-1 font-medium"
            >
              <span>Contact Dispatch on WhatsApp</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
