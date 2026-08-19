"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Confiança & Garantia",
      description: "Compromisso com o funcionamento do seu equipamento e transparência em todos os serviços.",
    },
    {
      icon: CheckCircle2,
      title: "Atendimento Especializado",
      description: "Equipe técnica qualificada para oferecer soluções eficientes e tirar suas dúvidas.",
    },
    {
      icon: MapPin,
      title: "Localização Acessível",
      description: "Duas lojas físicas estruturadas estrategicamente no coração de Erechim, RS.",
    },
  ];

  return (
    <section id="sobre" className="bg-white py-20 md:py-28 relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
              A JOE TECH
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
              Mais do que tecnologia.
            </h2>
            <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
              A Joe Tech reúne experiência em informática, games e assistência técnica para oferecer soluções para diferentes necessidades, desde o usuário que busca seu próximo equipamento até empresas que precisam de tecnologia para trabalhar.
            </p>

            {/* Core Pillars List */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-[#FE734A] border border-gray-100">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1A1A1A] mb-1">{pillar.title}</h4>
                      <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column - Stats / Geometric Display */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Background design elements */}
            <div className="absolute w-72 h-72 border border-dashed border-gray-200 -skew-x-12 -z-10 rounded-2xl" />
            <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#FE734A]/20" />
            <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#FE734A]/20" />

            <div className="w-full max-w-[400px] bg-[#1A1A1A] border border-white/5 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden">
              {/* Slanted decoration */}
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#FE734A]/10 skew-slanted" />

              <h3 className="text-sm font-extrabold text-[#FE734A] tracking-widest uppercase mb-8">
                ESTRUTURA CONFIRMADA
              </h3>

              {/* Stats Block */}
              <div className="space-y-8">
                <div className="space-y-2">
                  <span className="block text-5xl font-black text-white tracking-tight">
                    2
                  </span>
                  <span className="block text-xs font-bold text-[#A6A6A6] tracking-wider uppercase">
                    Lojas em Erechim
                  </span>
                </div>

                {/* 
                  NOTE: The following highlights (+16 years, +300 reviews) are ready
                  in code structure. They can be uncommented/modified below once confirmed.
                */}
                
                {/* 
                <div className="border-t border-white/5 pt-6 space-y-2">
                  <span className="block text-5xl font-black text-[#FE734A] tracking-tight">
                    +16
                  </span>
                  <span className="block text-xs font-bold text-[#A6A6A6] tracking-wider uppercase">
                    Anos de Experiência
                  </span>
                </div>

                <div className="border-t border-white/5 pt-6 space-y-2">
                  <span className="block text-5xl font-black text-white tracking-tight">
                    +300
                  </span>
                  <span className="block text-xs font-bold text-[#A6A6A6] tracking-wider uppercase">
                    Avaliações no Google
                  </span>
                </div>
                */}

                {/* Displaying structured placeholder for client validation */}
                <div className="border-t border-white/5 pt-6 text-xs text-[#A6A6A6] font-semibold italic">
                  * Números de experiência e avaliações pendentes de homologação.
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
