"use client";

import React from "react";
import Image from "next/image";
import PlasmaWave from "@/components/PlasmaWave";
import { ArrowRight, Laptop } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex items-center bg-[#1A1A1A] pt-24 overflow-hidden"
    >
      {/* PlasmaWave - Background animado da seção inteira */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <PlasmaWave
          colors={["#FE734A", "#ffffff"]}
          speed1={0.085}
          speed2={0.09}
          dir2={0.1}
          focalLength={0.75}
          bend1={1.1}
          bend2={0.8}
        />
      </div>

      {/* Filtro com efeito blur e overlay entre o background e o conteúdo */}
      <div className="absolute inset-0 z-[1] backdrop-blur-sm bg-[#1A1A1A]/30 pointer-events-none" />

      {/* Background geometric accents */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-[#FE734A] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-white rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FE734A]/10 border border-[#FE734A]/20 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE734A] animate-ping" />
              <span className="text-xs font-bold text-[#FE734A] tracking-widest uppercase">
                JOE TECH • ERECHIM/RS
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Tecnologia para quem{" "}
              <span className="relative inline-block text-[#FE734A]">
                vive conectado.
                <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#FE734A]/25 -skew-x-12" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#A6A6A6] max-w-xl font-medium leading-relaxed">
              Games, informática, acessórios e assistência técnica para você, sua
              casa e sua empresa.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#produtos"
                className="inline-flex items-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-6 py-3.5 rounded-md font-bold transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#FE734A]/15 hover:shadow-[#FE734A]/30"
              >
                Ver produtos
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#sobre"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/5 text-white px-6 py-3.5 rounded-md font-bold border border-white/30 hover:border-white transition-all duration-200 hover:-translate-y-0.5"
              >
                Conheça a Joe Tech
              </a>
            </div>

            {/* Accent Note */}
            <div className="flex items-center gap-2 pt-4 border-t border-white/5 max-w-md">
              <Laptop className="w-4 h-4 text-[#FE734A]" />
              <span className="text-sm font-semibold text-[#A6A6A6] tracking-wide">
                O ponto de encontro dos gamers de Erechim.
              </span>
            </div>
          </motion.div>

          {/* Right Column - Premium Compositions & Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            {/* Geometric Ornaments inspired by Logo */}
            
            {/* Top Slanted Orange Parallelogram Accent */}
            <div className="absolute -top-6 right-16 w-20 h-8 bg-[#FE734A] skew-slanted -z-10 shadow-lg shadow-[#FE734A]/25 opacity-90 hidden sm:block" />
            
            {/* Bottom Slanted White Block Accent */}
            <div className="absolute -bottom-6 left-12 w-28 h-6 bg-white skew-slanted -z-10 opacity-70 hidden sm:block" />

            {/* Dashed diagonal line ornament */}
            <div className="absolute -right-8 top-12 w-24 h-40 border-r-2 border-t-2 border-dashed border-[#A6A6A6]/20 -skew-x-12 -z-10 hidden lg:block" />
            <div className="absolute -left-8 bottom-12 w-24 h-40 border-l-2 border-b-2 border-dashed border-[#FE734A]/20 -skew-x-12 -z-10 hidden lg:block" />

            {/* Glowing background behind image container */}
            <div className="absolute inset-0 bg-[#FE734A]/5 rounded-2xl filter blur-xl -z-10" />

            {/* Main Image Container with a stylish geometric border */}
            <div className="relative w-full max-w-[500px] aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl shadow-black/80 group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
              <Image
                src="/hero-setup.jpg"
                alt="Setup Gamer Premium Joe Tech"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                priority
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* L-shaped orange corner design overlays */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#FE734A] z-20 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#FE734A] z-20 pointer-events-none" />
            </div>

            {/* Small floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 right-8 bg-[#262626] border border-white/10 rounded-lg p-3 shadow-xl flex items-center gap-3 z-20 max-w-[200px]"
            >
              <div className="w-3 h-3 rounded-full bg-[#FE734A] flex-shrink-0 animate-pulse" />
              <p className="text-xs font-bold text-white leading-tight">
                Assistência técnica & Vendas em Erechim
              </p>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
