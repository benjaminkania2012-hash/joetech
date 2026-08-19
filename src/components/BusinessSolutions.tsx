"use client";

import React from "react";
import { Laptop, Cpu, Network, Keyboard, ShieldAlert, Settings, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function BusinessSolutions() {
  const solutions = [
    {
      icon: Cpu,
      title: "Computadores",
      description: "Equipamentos de alta durabilidade e produtividade configurados para escritório.",
    },
    {
      icon: Laptop,
      title: "Notebooks",
      description: "Notebooks corporativos leves e potentes para garantir mobilidade à sua equipe.",
    },
    {
      icon: Network,
      title: "Redes",
      description: "Projetos de infraestrutura, cabeamento estruturado e conectividade Wi-Fi robusta.",
    },
    {
      icon: Keyboard,
      title: "Periféricos",
      description: "Acessórios ergonômicos e periféricos necessários para o dia a dia do escritório.",
    },
    {
      icon: ShieldAlert,
      title: "Nobreaks",
      description: "Proteção contra quedas de energia para servidores e estações de trabalho críticas.",
    },
    {
      icon: Settings,
      title: "Infraestrutura",
      description: "Soluções e consultoria de TI de ponta a ponta para otimizar o seu negócio.",
    },
  ];

  const whatsappUrl = "https://wa.me/555421065406?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20ou%20consultoria%20de%20TI%20para%20minha%20empresa.";

  return (
    <section id="empresas" className="bg-[#F8F9FA] py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
            SOLUÇÕES CORPORATIVAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Tecnologia para sua empresa.
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            Equipamentos e soluções completas para empresas que precisam de tecnologia confiável e produtividade no dia a dia.
          </p>
          <div className="w-16 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white border border-gray-100 rounded-xl p-8 transition-all duration-300 hover:border-[#FE734A]/30 hover:shadow-xl hover:shadow-gray-200/40 relative group"
              >
                {/* Decorative border bar */}
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-[#FE734A] rounded-t-full transition-all duration-300 group-hover:w-full" />

                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100 mb-6 group-hover:text-[#FE734A] group-hover:bg-[#FE734A]/5 transition-all duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Details */}
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-3 group-hover:text-[#FE734A] transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* B2B Consultation CTA */}
        <div className="text-center bg-white border border-gray-100 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left space-y-2">
            <h4 className="text-xl font-bold text-[#1A1A1A]">
              Precisa de um projeto de TI estruturado?
            </h4>
            <p className="text-sm text-gray-500 font-medium">
              Fale com um consultor corporativo Joe Tech para solicitar orçamentos e faturamento sob medida.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#FE734A] text-white px-6 py-3.5 rounded-md font-bold text-sm transition-all duration-300 active:scale-[0.98] shadow-md shadow-black/5 hover:shadow-[#FE734A]/15"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            Falar com a Joe Tech
          </a>
        </div>

      </div>
    </section>
  );
}
