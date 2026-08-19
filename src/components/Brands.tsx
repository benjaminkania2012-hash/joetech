"use client";

import React from "react";
import { motion } from "framer-motion";

interface Brand {
  name: string;
  originalColorClass: string;
  svgIcon: React.ReactNode;
}

export default function Brands() {
  const brands: Brand[] = [
    {
      name: "Intel",
      originalColorClass: "hover:text-[#0068B5]",
      svgIcon: (
        <svg viewBox="0 0 120 40" className="h-8 w-auto fill-current">
          <path d="M12,5 L12,35 L16,35 L16,5 Z M24,15 L24,35 L28,35 L28,15 Z M24,5 L24,10 L28,10 L28,5 Z M36,5 L36,15 L32,15 L32,35 L44,35 L44,30 L36,30 L36,20 L44,20 L44,5 Z M52,5 L52,10 L64,10 L64,15 L52,15 L52,35 L56,35 L56,20 L64,20 L64,35 L68,35 L68,5 Z M76,5 L76,15 L88,15 L88,20 L76,20 L76,30 L88,30 L88,35 L72,35 L72,5 Z" />
        </svg>
      ),
    },
    {
      name: "AMD",
      originalColorClass: "hover:text-[#ED1C24]",
      svgIcon: (
        <svg viewBox="0 0 120 40" className="h-8 w-auto fill-current">
          <path d="M10,5 L30,5 L35,15 L15,15 L20,25 L40,25 L45,35 L25,35 Z M50,5 L62,35 L68,35 L72,25 L76,35 L82,35 L94,5 L88,5 L80,25 L76,15 L72,25 L64,5 Z M100,5 L100,35 L116,35 C120,35 122,30 122,20 C122,10 120,5 116,5 Z M106,10 L112,10 C115,10 116,14 116,20 C116,26 115,30 112,30 L106,30 Z" />
        </svg>
      ),
    },
    {
      name: "ASUS",
      originalColorClass: "hover:text-[#00539B]",
      svgIcon: (
        <svg viewBox="0 0 120 40" className="h-6 w-auto fill-current">
          <path d="M5,5 L15,35 L20,35 L25,20 L30,35 L35,35 L45,5 L38,5 L32,26 L27,10 L23,10 L18,26 L12,5 Z M50,5 L50,15 L65,15 L65,20 L50,20 L50,30 L65,30 L65,35 L45,35 L45,5 Z M75,5 C70,5 68,10 68,18 L68,22 C68,30 70,35 75,35 C80,35 82,30 82,22 L82,18 C82,10 80,5 75,5 Z M75,10 C77,10 77,14 77,18 L77,22 C77,26 77,30 75,30 C73,30 73,26 73,22 L73,18 C73,14 73,10 75,10 Z M90,5 L90,25 C90,30 92,35 98,35 C104,35 106,30 106,25 L106,5 L100,5 L100,25 C100,28 99,30 98,30 C97,30 96,28 96,25 L96,5 Z" />
        </svg>
      ),
    },
    {
      name: "Logitech",
      originalColorClass: "hover:text-[#00B8FC]",
      svgIcon: (
        <svg viewBox="0 0 120 40" className="h-8 w-auto fill-current">
          <path d="M12,5 C7,5 5,8 5,14 L5,26 C5,32 7,35 12,35 C17,35 19,32 19,26 L19,14 C19,8 17,5 12,5 Z M12,10 C14,10 14,14 14,16 L14,24 C14,26 14,30 12,30 C10,30 10,26 10,24 L10,16 C10,14 10,10 12,10 Z M28,15 L28,35 L32,35 L32,15 Z M28,5 L28,10 L32,10 L32,5 Z M44,15 L44,20 C44,28 46,35 52,35 C58,35 60,28 60,20 L60,15 L56,15 L56,20 C56,26 55,30 52,30 C49,30 48,26 48,20 L48,15 Z M70,15 L70,35 L74,35 L74,20 L82,20 L82,15 Z M90,15 L90,35 L94,35 L94,20 L102,20 L102,15 Z" />
        </svg>
      ),
    },
    {
      name: "Sony",
      originalColorClass: "hover:text-[#FFFFFF]",
      svgIcon: (
        <svg viewBox="0 0 120 40" className="h-5 w-auto fill-current">
          <path d="M10,5 L30,5 C35,5 38,8 38,12 L38,15 C38,19 35,22 30,22 L16,22 L16,35 L10,35 Z M16,10 L28,10 C30,10 32,11 32,13 L32,14 C32,16 30,17 28,17 L16,17 Z M52,5 C46,5 44,8 44,14 L44,18 C44,22 46,25 50,26 C54,27 58,28 58,30 C58,32 56,33 52,33 C48,33 46,32 46,30 L40,30 C40,35 44,38 52,38 C60,38 64,35 64,30 C64,26 62,23 58,22 C54,21 50,20 50,18 C50,16 52,15 56,15 C60,15 62,16 62,18 L68,18 C68,13 64,5 52,5 Z M76,5 L76,35 L82,35 L82,5 Z M90,5 L90,20 L102,5 L110,5 L98,20 L110,35 L102,35 L92,22 L92,35 L86,35 L86,5 Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white py-12 md:py-16 relative border-t border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <h3 className="text-sm font-extrabold text-gray-400 tracking-widest uppercase">
            Trabalhamos com grandes marcas
          </h3>
        </div>

        {/* Logos container with Grayscale to Color transition */}
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 lg:gap-20">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`text-[#A6A6A6] transition-all duration-300 ${brand.originalColorClass} hover:scale-105 filter grayscale hover:grayscale-0 cursor-pointer`}
              title={brand.name}
            >
              {brand.svgIcon}
            </motion.div>
          ))}
        </div>

        {/* Note on brand verification */}
        <div className="text-center mt-8 text-[10px] text-gray-400 font-semibold italic">
          * Marcas parceiras ilustrativas do mercado de tecnologia e games. Sujeito a alteração.
        </div>

      </div>
    </section>
  );
}
