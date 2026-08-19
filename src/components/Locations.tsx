"use client";

import React from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface StoreLocation {
  id: string;
  name: string;
  address: string[];
  mapsUrl: string;
}

export default function Locations() {
  const stores: StoreLocation[] = [
    {
      id: "sonda",
      name: "MASTER SONDA SHOPPING",
      address: [
        "Av. Sete de Setembro, 1200",
        "Sala 40 — Subsolo",
        "Fátima",
        "Erechim — RS",
        "99709-290",
      ],
      mapsUrl: "https://maps.google.com/?q=Av.+Sete+de+Setembro,+1200,+Sala+40+-+Subsolo,+Fátima,+Erechim+-+RS,+99709-290",
    },
    {
      id: "centro",
      name: "CENTRO",
      address: [
        "Rua Pedro Álvares Cabral, 263",
        "Centro",
        "Erechim — RS",
        "99700-296",
      ],
      mapsUrl: "https://maps.google.com/?q=Rua+Pedro+Álvares+Cabral,+263,+Centro,+Erechim+-+RS,+99700-296",
    },
  ];

  // Embedded map URL centered in Erechim showing the general area of the stores
  const embedMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.9691885449767!2d-52.2762283!3d-27.6353282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e2bfa7c5c00001%3A0x0!2zMjc°MzgnMDcuMiJTIDUy°MTYnMzQuNCJX!5e0!3m2!1spt-BR!2sbr!4v1700000000000";

  return (
    <section id="lojas" className="bg-white py-20 md:py-28 relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
            NOSSAS LOJAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Encontre a Joe Tech.
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            Visite uma de nossas duas unidades em Erechim e confira de perto nossas novidades e suporte.
          </p>
          <div className="w-16 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Store Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {stores.map((store, index) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 border border-gray-100 rounded-xl p-8 text-left flex flex-col justify-between hover:border-[#FE734A]/30 hover:shadow-lg transition-all duration-300 flex-1 group"
              >
                <div>
                  {/* Pin Icon Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-[#FE734A]/10 flex items-center justify-center text-[#FE734A] border border-[#FE734A]/20">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#1A1A1A] group-hover:text-[#FE734A] transition-colors duration-200">
                      {store.name}
                    </h3>
                  </div>

                  {/* Address List */}
                  <div className="space-y-1 pl-1 mb-8">
                    {store.address.map((line, i) => (
                      <p key={i} className="text-sm sm:text-base text-gray-600 font-medium">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Directions Button */}
                <a
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FE734A] text-[#1A1A1A] hover:text-white py-3.5 rounded-md font-bold text-xs sm:text-sm border border-gray-200 hover:border-[#FE734A] transition-all duration-300 active:scale-[0.98] shadow-sm"
                >
                  <Navigation className="w-4 h-4" />
                  Como chegar
                  <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
                </a>
              </motion.div>
            ))}
          </div>

          {/* Right Side: Map Container */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 w-full min-h-[350px] lg:min-h-full bg-gray-50 border border-gray-100 rounded-xl overflow-hidden shadow-sm relative group"
          >
            <iframe
              src={embedMapUrl}
              className="absolute inset-0 w-full h-full border-0 filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa das Lojas Joe Tech em Erechim RS"
            />
            {/* Outline corner overlays for premium feel */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#FE734A] opacity-30 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#FE734A] opacity-30 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
