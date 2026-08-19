/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShopProvider, useShop } from "./context/ShopContext";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CategoriesSection } from "./components/CategoriesSection";
import { ProductGrid } from "./components/ProductGrid";
import { RecentlyViewedSection } from "./components/RecentlyViewedSection";
import { PromoBanner } from "./components/PromoBanner";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { AboutSection } from "./components/AboutSection";
import { CustomerReviews } from "./components/CustomerReviews";
import { FaqSection } from "./components/FaqSection";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { CheckoutModal } from "./components/CheckoutModal";
import { SearchModal } from "./components/SearchModal";
import { SizeGuideModal } from "./components/SizeGuideModal";
import { OrderTrackingModal } from "./components/OrderTrackingModal";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { MobileBottomNav } from "./components/MobileBottomNav";
import { ToastContainer } from "./components/ToastContainer";

const MainStoreContent: React.FC = () => {
  const { selectedProduct, closeProductDetails } = useShop();

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-100 flex flex-col selection:bg-amber-400 selection:text-black pb-16 lg:pb-0">
      {/* Navigation */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Page Flow */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Product Categories */}
        <CategoriesSection />

        {/* 3. Featured & Filterable Product Catalog */}
        <ProductGrid />

        {/* 4. Recently Viewed Slippers (Dynamic) */}
        <RecentlyViewedSection />

        {/* 5. Limited Time Special Promotion */}
        <PromoBanner />

        {/* 6. Why Choose Osei Slippers */}
        <WhyChooseUs />

        {/* 7. About Osei Slippers */}
        <AboutSection />

        {/* 8. Real Customer Testimonials */}
        <CustomerReviews />

        {/* 9. Frequently Asked Questions */}
        <FaqSection />

        {/* 10. Newsletter Subscription */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav />

      {/* Modals and Drawers */}
      <ProductDetailModal 
        product={selectedProduct} 
        onClose={closeProductDetails} 
      />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <SearchModal />
      <SizeGuideModal />
      <OrderTrackingModal />

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainStoreContent />
    </ShopProvider>
  );
}
