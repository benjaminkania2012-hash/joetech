"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MessageSquare, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Hotspot {
  id: string;
  name: string;
  description: string;
  top: string;
  left: string;
  message: string;
}

export default function SetupBuilder() {
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const getWhatsAppUrl = (message: string) => {
    return `https://wa.me/555421065406?text=${encodeURIComponent(message)}`;
  };

  const hotspots: Hotspot[] = [
    {
      id: "pc",
      name: "PC Gamer",
      description: "Máquinas montadas sob medida com refrigeração eficiente e o melhor desempenho gráfico.",
      top: "32%",
      left: "88%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de consultar opções e orçamento de PC Gamer.",
    },
    {
      id: "monitor",
      name: "Monitor Gamer",
      description: "Telas curvas e ultrawide com alta taxa de atualização para máxima imersão.",
      top: "38%",
      left: "52%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de consultar opções e valores de Monitores Gamer.",
    },
    {
      id: "mic",
      name: "Microfone",
      description: "Microfones condensadores com braço articulado para podcasts e streaming.",
      top: "38%",
      left: "28%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de informações e modelos de Microfone.",
    },
    {
      id: "headset",
      name: "Headset Pro",
      description: "Áudio surround de alta definição e isolamento acústico para comunicação limpa.",
      top: "58%",
      left: "84%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de consultar opções de Headset Gamer.",
    },
    {
      id: "keyboard",
      name: "Teclado Mecânico",
      description: "Switches mecânicos de alta durabilidade e tempo de resposta instantâneo.",
      top: "70%",
      left: "46%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de consultar modelos de Teclado Mecânico.",
    },
    {
      id: "mouse",
      name: "Mouse Gamer",
      description: "Ergonomia avançada, sensores ópticos de alta precisão e peso reduzido.",
      top: "74%",
      left: "60%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de ver opções e valores de Mouse Gamer.",
    },
    {
      id: "chair",
      name: "Cadeira Gamer",
      description: "Ergonomia de ponta com regulagens completas para manter o conforto por horas.",
      top: "67%",
      left: "9%",
      message: "Olá! Vi o setup no site da Joe Tech e gostaria de consultar modelos e valores de Cadeira Gamer.",
    },
  ];

  const generalWhatsappUrl = getWhatsAppUrl(
    "Olá! Gostaria de ajuda para montar meu setup personalizado na Joe Tech."
  );

  return (
    <section className="bg-white py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Seu setup começa aqui.
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium">
            Monte um ambiente feito para jogar, trabalhar e criar. Clique nos itens para consultar.
          </p>
          <div className="w-16 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Interactive Image Container */}
        <div className="relative w-full max-w-[900px] mx-auto aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl shadow-gray-300 border border-gray-100 group">
          <Image
            src="/setup-builder.png"
            alt="Setup Gamer Interativo Joe Tech"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300" />

          {/* Hotspots Mapping */}
          {hotspots.map((spot) => (
            <div
              key={spot.id}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ top: spot.top, left: spot.left }}
            >
              {/* Pulse circle link button leading to WhatsApp */}
              <a
                href={getWhatsAppUrl(spot.message)}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveHotspot(spot.id)}
                onMouseLeave={() => setActiveHotspot(null)}
                className="relative w-8 h-8 rounded-full bg-[#FE734A] flex items-center justify-center text-white focus:outline-none transition-transform hover:scale-110 active:scale-95 shadow-md shadow-[#FE734A]/40 cursor-pointer"
                aria-label={`Consultar ${spot.name} no WhatsApp`}
              >
                <span className="absolute inset-0 rounded-full bg-[#FE734A] animate-ping opacity-60 pointer-events-none" />
                <HelpCircle className="w-4 h-4 relative z-10" />
              </a>

              {/* Tooltip Card */}
              <AnimatePresence>
                {activeHotspot === spot.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 w-60 sm:w-64 bg-[#1A1A1A] border border-white/10 rounded-xl p-4 shadow-2xl text-left pointer-events-none z-30"
                  >
                    {/* Small triangle arrow pointer */}
                    <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1A1A1A] border-r border-b border-white/10 rotate-45" />

                    <h4 className="text-sm font-extrabold text-[#FE734A] tracking-wider uppercase mb-1">
                      {spot.name}
                    </h4>
                    <p className="text-xs text-[#A6A6A6] font-medium leading-relaxed mb-2.5">
                      {spot.description}
                    </p>

                    <div className="pt-2 border-t border-white/10 flex items-center gap-1.5 text-[11px] font-bold text-[#FE734A]">
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>Clique para cotar no WhatsApp</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Mobile/Desktop Helper Grid displaying items clearly with direct WhatsApp links */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 mt-12">
          {hotspots.map((spot) => (
            <a
              key={spot.id}
              href={getWhatsAppUrl(spot.message)}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActiveHotspot(spot.id)}
              onMouseLeave={() => setActiveHotspot(null)}
              className={`p-3 border rounded-lg text-xs font-bold tracking-wide uppercase transition-all duration-300 flex flex-col items-center justify-center text-center gap-1.5 group ${
                activeHotspot === spot.id
                  ? "bg-[#FE734A] text-white border-[#FE734A] shadow-md shadow-[#FE734A]/20 scale-105"
                  : "bg-gray-50 text-[#1A1A1A] border-gray-200 hover:bg-gray-100 hover:border-gray-300"
              }`}
            >
              <MessageSquare className={`w-3.5 h-3.5 transition-colors ${activeHotspot === spot.id ? "text-white" : "text-[#FE734A] group-hover:scale-110"}`} />
              <span>{spot.name}</span>
            </a>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className="text-center mt-12">
          <a
            href={generalWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-8 py-4 rounded-md font-bold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#FE734A]/15 hover:shadow-[#FE734A]/30"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            Quero montar meu setup completo
          </a>
        </div>
      </div>
    </section>
  );
}
