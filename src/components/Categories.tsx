"use client";

import React from "react";
import { Gamepad2, Monitor, Building2, Wrench, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Categories() {
  const categories = [
    {
      id: "games",
      icon: Gamepad2,
      emoji: "🎮",
      title: "GAMES",
      description:
        "Consoles, jogos, controles e acessórios para transformar sua experiência gamer.",
      href: "#produtos",
    },
    {
      id: "informatica",
      icon: Monitor,
      emoji: "🖥️",
      title: "INFORMÁTICA",
      description:
        "Computadores, notebooks, periféricos e equipamentos para o seu dia a dia.",
      href: "#produtos",
    },
    {
      id: "empresas",
      icon: Building2,
      emoji: "🏢",
      title: "EMPRESAS",
      description:
        "Tecnologia e infraestrutura sob medida para manter seu negócio funcionando.",
      href: "#empresas",
    },
    {
      id: "assistencia",
      icon: Wrench,
      emoji: "🛠️",
      title: "ASSISTÊNCIA TÉCNICA",
      description:
        "Manutenção de PCs, notebooks e consoles com diagnóstico rápido e suporte especializado.",
      href: "#servicos",
    },
  ];

  return (
    <section id="servicos" className="bg-white py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Tudo o que você precisa em tecnologia.
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium">
            Soluções completas para gamers, usuários domésticos e empresas.
          </p>
          <div className="w-16 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.a
                key={category.id}
                href={category.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between bg-white border border-gray-100 rounded-xl p-8 transition-all duration-300 hover:border-[#FE734A] hover:-translate-y-2 hover:shadow-xl hover:shadow-gray-200/50 cursor-pointer"
              >
                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-gray-50 rounded-lg text-gray-700 group-hover:bg-[#FE734A]/5 group-hover:text-[#FE734A] transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xl select-none">{category.emoji}</span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-3 group-hover:text-[#FE734A] transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">
                    {category.description}
                  </p>
                </div>

                {/* Explore Link */}
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1A1A1A] group-hover:text-[#FE734A] transition-colors duration-300 pt-2 border-t border-gray-50 mt-auto">
                  Explorar
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
