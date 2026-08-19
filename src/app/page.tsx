import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import SetupBuilder from "@/components/SetupBuilder";
import TechAssistance from "@/components/TechAssistance";
import BusinessSolutions from "@/components/BusinessSolutions";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Locations from "@/components/Locations";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#1A1A1A]">
      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main>
        {/* Section 1 & 2: Hero & Presentation */}
        <Hero />

        {/* Section 3: Categories grid */}
        <Categories />

        {/* Section 4: Featured products vitrine */}
        <FeaturedProducts />

        {/* Section 5: Setup builder hotspot showcase */}
        <SetupBuilder />

        {/* Section 6: Assistance specialized cards */}
        <TechAssistance />

        {/* Section 7: B2B Business solutions */}
        <BusinessSolutions />

        {/* Section 8: Institutional text and stats */}
        <About />

        {/* Section 11: Customer reviews list */}
        <Reviews />

        {/* Section 12: Stores addresses and dynamic map */}
        <Locations />

        {/* Section 13: Orange action banner */}
        <Contact />
      </main>

      {/* Footer copyright and structure */}
      <Footer />

      {/* Floating WhatsApp contact accessibility */}
      <WhatsAppButton />
    </div>
  );
}
