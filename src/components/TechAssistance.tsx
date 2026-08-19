"use client";

import React from "react";
import { Search, PenTool, Sparkles, Cpu, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function TechAssistance() {
  const services = [
    {
      icon: Search,
      title: "Diagnóstico",
      description: "Identificação precisa de falhas de hardware e software para indicar a melhor solução para seu equipamento.",
    },
    {
      icon: PenTool,
      title: "Manutenção",
      description: "Reparos avançados em computadores, notebooks e consoles com componentes de alta qualidade e garantia.",
    },
    {
      icon: Sparkles,
      title: "Limpeza",
      description: "Higienização completa preventiva, remoção de poeira e troca de pasta térmica para evitar superaquecimento.",
    },
    {
      icon: Cpu,
      title: "Upgrade",
      description: "Instalação de SSDs, memória RAM, processadores e placas de vídeo para dar uma nova vida ao seu sistema.",
    },
  ];

  const whatsappUrl = "https://wa.me/555421065406?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20assist%C3%AAncia%20t%C3%A9cnica%20para%20meu%20equipamento.";

  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
            ASSISTÊNCIA TÉCNICA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Seu equipamento merece cuidado especializado.
          </h2>
          <p className="text-base sm:text-lg text-[#A6A6A6] font-medium leading-relaxed">
            Problemas no computador, notebook ou console? A Joe Tech oferece assistência técnica para ajudar você a voltar a usar seu equipamento com tranquilidade.
          </p>
          <div className="w-12 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#262626] border border-white/5 rounded-xl p-8 transition-all duration-300 hover:border-[#FE734A]/30 hover:-translate-y-1 relative overflow-hidden group"
              >
                {/* Slanted subtle orange background ornament in card */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FE734A]/5 rounded-bl-full translate-x-8 -translate-y-8 group-hover:bg-[#FE734A]/10 transition-colors duration-300" />

                {/* Service Icon */}
                <div className="w-12 h-12 rounded-lg bg-[#1A1A1A] flex items-center justify-center text-[#FE734A] border border-white/5 mb-6 group-hover:border-[#FE734A]/25 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Service Details */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#FE734A] transition-colors duration-200">
                  {service.title}
                </h3>
                <p className="text-sm text-[#A6A6A6] font-medium leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Area */}
        <div className="text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-8 py-4 rounded-md font-bold text-base transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#FE734A]/15 hover:shadow-[#FE734A]/30"
          >
            <MessageSquare className="w-5 h-5 fill-current" />
            Solicitar assistência
          </a>
        </div>
      </div>
    </section>
  );
}
