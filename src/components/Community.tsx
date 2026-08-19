"use client";

import React from "react";
import Image from "next/image";
import { Users, Trophy, Store, Share2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Community() {
  const galleryItems = [
    {
      id: 1,
      image: "/store-arena.png",
      title: "Nossa Loja & Arena",
      description: "Espaço tecnológico equipado com o que há de melhor em hardware.",
      icon: Store,
      span: "md:col-span-2 lg:col-span-2",
    },
    {
      id: 2,
      image: "/gamer-tournament.png",
      title: "Campeonatos de Esports",
      description: "Conectando e premiando os melhores talentos de Erechim e região.",
      icon: Trophy,
      span: "md:col-span-1 lg:col-span-1",
    },
    {
      id: 3,
      title: "Faça Parte da Nossa Comunidade",
      description: "Envie a foto do seu setup gamer nas redes sociais e use a tag #JoeTechSetup para aparecer na nossa galeria oficial!",
      icon: Users,
      isPlaceholder: true,
      span: "md:col-span-3 lg:col-span-3",
    },
  ];

  return (
    <section className="bg-[#1A1A1A] py-20 md:py-28 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4 text-left">
          <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
            JOE TECH + COMUNIDADE GAMER
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            O ponto de encontro dos gamers de Erechim.
          </h2>
          <p className="text-base sm:text-lg text-[#A6A6A6] font-medium leading-relaxed max-w-2xl">
            A Joe Tech faz parte da comunidade gamer de Erechim, conectando tecnologia, games, eventos e pessoas.
          </p>
          <div className="w-12 h-1 bg-[#FE734A] rounded-full skew-slanted" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => {
            const Icon = item.icon;
            
            if (item.isPlaceholder) {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`bg-[#262626] border border-dashed border-white/10 rounded-xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 ${item.span} group`}
                >
                  <div className="text-left space-y-4 max-w-xl">
                    <div className="w-12 h-12 rounded-lg bg-[#FE734A]/10 flex items-center justify-center text-[#FE734A] border border-[#FE734A]/20">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#FE734A] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A6A6A6] font-medium leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-2 bg-white hover:bg-[#FE734A] text-[#1A1A1A] hover:text-white px-6 py-3.5 rounded-md font-bold text-sm transition-all duration-300 shadow-md shadow-black/10 active:scale-[0.98]"
                  >
                    <Share2 className="w-4 h-4" />
                    Compartilhar Setup
                  </a>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative aspect-[16/10] md:aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden border border-white/5 group ${item.span}`}
              >
                {/* Image overlay gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                
                {/* Image */}
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                )}

                {/* Content Overlay */}
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end text-left">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded bg-[#FE734A] flex items-center justify-center text-white shadow-md shadow-[#FE734A]/35">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FE734A] transition-colors duration-200">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A6A6A6] font-medium max-w-md leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Orange geometrical framing outline on hover */}
                <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#FE734A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />
                <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#FE734A] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
