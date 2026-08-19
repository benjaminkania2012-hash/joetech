"use client";

import React from "react";
import { MessageSquare, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

interface CategoryCard {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  svgType:
    | "pc"
    | "pc-office"
    | "notebook"
    | "console"
    | "controller"
    | "gamer-chair"
    | "office-chair"
    | "monitor"
    | "headset"
    | "microphone"
    | "keyboard"
    | "mouse";
  description: string;
}

export default function FeaturedProducts() {
  const items: CategoryCard[] = [
    {
      id: "pc-gamer",
      name: "PC Gamer",
      category: "COMPUTADORES",
      categoryId: "pcs",
      svgType: "pc",
      description: "Montagens personalizadas de alto desempenho para jogos e streaming.",
    },
    {
      id: "pc-office",
      name: "PC para Escritório",
      category: "COMPUTADORES",
      categoryId: "pcs-office",
      svgType: "pc-office",
      description: "Máquinas ágeis e confiáveis para empresas, estudos e home office.",
    },
    {
      id: "notebooks",
      name: "Notebooks",
      category: "PORTÁTEIS",
      categoryId: "notebooks",
      svgType: "notebook",
      description: "Modelos gamer e corporativos para máxima produtividade onde você estiver.",
    },
    {
      id: "consoles",
      name: "Consoles",
      category: "GAMES",
      categoryId: "consoles",
      svgType: "console",
      description: "PlayStation, Xbox, Nintendo e os últimos lançamentos do mundo dos games.",
    },
    {
      id: "controles",
      name: "Controles",
      category: "GAMES",
      categoryId: "controles",
      svgType: "controller",
      description: "Controles originais, sem fio e profissionais para todas as plataformas.",
    },
    {
      id: "cadeiras-gamer",
      name: "Cadeira Gamer",
      category: "CONFORTO",
      categoryId: "cadeiras-gamer",
      svgType: "gamer-chair",
      description: "Ergonomia de ponta com design gamer para longas horas de gameplay.",
    },
    {
      id: "cadeiras-office",
      name: "Cadeira de Escritório",
      category: "CONFORTO",
      categoryId: "cadeiras-office",
      svgType: "office-chair",
      description: "Conforto postural e elegância para o seu ambiente corporativo e home office.",
    },
    {
      id: "monitores",
      name: "Monitores",
      category: "DISPLAYS",
      categoryId: "monitores",
      svgType: "monitor",
      description: "Telas de alta taxa de atualização, ultrawide e resolução profissional.",
    },
    {
      id: "headsets",
      name: "Headsets",
      category: "ÁUDIO",
      categoryId: "headsets",
      svgType: "headset",
      description: "Imersão sonora espacial e microfones nítidos para comunicação clara.",
    },
    {
      id: "microfones",
      name: "Microfones",
      category: "ÁUDIO",
      categoryId: "microfones",
      svgType: "microphone",
      description: "Microfones condensadores e dinâmicos para streaming, podcast e reuniões.",
    },
    {
      id: "teclados",
      name: "Teclados",
      category: "PERIFÉRICOS",
      categoryId: "teclados",
      svgType: "keyboard",
      description: "Teclados mecânicos, switches customizados, sem fio e iluminação RGB.",
    },
    {
      id: "mouses",
      name: "Mouses",
      category: "PERIFÉRICOS",
      categoryId: "mouses",
      svgType: "mouse",
      description: "Sensores ópticos de alta precisão, ultraleves e com pegada ergonômica.",
    },
  ];

  const getProductSvg = (type: CategoryCard["svgType"]) => {
    switch (type) {
      case "pc":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Case body */}
            <rect x="25" y="15" width="48" height="70" rx="4" stroke="white" strokeWidth="2" />
            <line x1="25" y1="28" x2="73" y2="28" stroke="white" strokeWidth="1" />
            {/* Front Panel Grid */}
            <line x1="73" y1="20" x2="73" y2="80" />
            {/* Fans */}
            <circle cx="49" cy="40" r="10" strokeDasharray="4 2" />
            <circle cx="49" cy="65" r="10" strokeDasharray="4 2" />
            {/* Inner Component Blocks */}
            <rect x="32" y="32" width="16" height="12" fill="#FE734A" fillOpacity="0.2" />
            <rect x="32" y="52" width="30" height="6" fill="white" fillOpacity="0.3" />
            {/* Feet */}
            <line x1="32" y1="85" x2="32" y2="90" stroke="white" strokeWidth="3" />
            <line x1="66" y1="85" x2="66" y2="90" stroke="white" strokeWidth="3" />
          </svg>
        );
      case "pc-office":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Clean Office Tower */}
            <rect x="30" y="18" width="40" height="66" rx="3" stroke="white" strokeWidth="2" />
            {/* Power button & Drive slot */}
            <circle cx="50" cy="28" r="3" fill="#FE734A" stroke="none" />
            <line x1="38" y1="38" x2="62" y2="38" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="38" y1="44" x2="62" y2="44" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            {/* Ventilation slots */}
            <line x1="38" y1="62" x2="62" y2="62" stroke="#FE734A" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="38" y1="68" x2="62" y2="68" stroke="#FE734A" strokeWidth="1.5" strokeDasharray="3 3" />
            <line x1="38" y1="74" x2="62" y2="74" stroke="#FE734A" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Feet */}
            <line x1="36" y1="84" x2="36" y2="88" stroke="white" strokeWidth="3" />
            <line x1="64" y1="84" x2="64" y2="88" stroke="white" strokeWidth="3" />
          </svg>
        );
      case "notebook":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Screen */}
            <rect x="20" y="20" width="60" height="42" rx="3" stroke="white" strokeWidth="2" />
            <rect x="24" y="24" width="52" height="34" fill="#FE734A" fillOpacity="0.1" />
            {/* Keyboard base */}
            <path d="M10,68 L90,68 L82,78 L18,78 Z" fill="#1A1A1A" stroke="white" strokeWidth="2" />
            <line x1="25" y1="73" x2="75" y2="73" stroke="white" strokeWidth="1.5" strokeDasharray="6 3" />
            {/* Trackpad */}
            <rect x="42" y="74" width="16" height="3" rx="0.5" stroke="white" strokeWidth="1" />
          </svg>
        );
      case "console":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Standing PS5 style console */}
            <path
              d="M40,15 C45,18 45,82 40,85 C40,85 52,82 52,50 C52,18 40,15 40,15"
              fill="#FE734A"
              fillOpacity="0.1"
              stroke="#FE734A"
            />
            <path d="M36,12 L38,88" stroke="white" strokeWidth="2.5" />
            <path d="M54,12 L52,88" stroke="white" strokeWidth="2.5" />
            {/* Stand */}
            <ellipse cx="45" cy="88" rx="16" ry="4" stroke="white" strokeWidth="2" />
            {/* Lights */}
            <line x1="43" y1="20" x2="43" y2="75" stroke="#FE734A" strokeWidth="1" />
          </svg>
        );
      case "controller":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Top Shoulder Bumpers */}
            <path d="M26,26 C30,22 38,22 43,24" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M57,24 C62,22 70,22 74,26" stroke="white" strokeWidth="2.2" strokeLinecap="round" />

            {/* Controller Body */}
            <path
              d="M34,26 C42,25 58,25 66,26 C75,26 84,31 87,42 C89,52 86,68 81,78 C78,84 72,85 67,79 C62,72 58,62 50,62 C42,62 38,72 33,79 C28,85 22,84 19,78 C14,68 11,52 13,42 C16,31 25,26 34,26 Z"
              fill="#1A1A1A"
              stroke="white"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Center Touchpad / Lightbar */}
            <path d="M43,29 L57,29 L55,34 L45,34 Z" fill="#FE734A" fillOpacity="0.3" stroke="#FE734A" strokeWidth="1" />

            {/* Center Home / Guide Button */}
            <circle cx="50" cy="44" r="3" stroke="white" strokeWidth="1.2" fill="#FE734A" />

            {/* D-Pad on Left */}
            <path
              d="M27,37 L31,37 L31,41 L35,41 L35,45 L31,45 L31,49 L27,49 L27,45 L23,45 L23,41 L27,41 Z"
              fill="white"
              stroke="none"
            />

            {/* Action Buttons on Right (Diamond layout) */}
            <circle cx="71" cy="37" r="2.5" fill="#FE734A" stroke="none" />
            <circle cx="77" cy="43" r="2.5" fill="white" stroke="none" />
            <circle cx="71" cy="49" r="2.5" fill="white" stroke="none" />
            <circle cx="65" cy="43" r="2.5" fill="white" stroke="none" />

            {/* Left Thumbstick / Analog */}
            <circle cx="39" cy="57" r="6.5" stroke="white" strokeWidth="1.5" fill="#FE734A" fillOpacity="0.2" />
            <circle cx="39" cy="57" r="3.5" stroke="white" strokeWidth="1.2" fill="#1A1A1A" />
            <circle cx="39" cy="57" r="1.5" fill="#FE734A" stroke="none" />

            {/* Right Thumbstick / Analog */}
            <circle cx="61" cy="57" r="6.5" stroke="white" strokeWidth="1.5" fill="#FE734A" fillOpacity="0.2" />
            <circle cx="61" cy="57" r="3.5" stroke="white" strokeWidth="1.2" fill="#1A1A1A" />
            <circle cx="61" cy="57" r="1.5" fill="#FE734A" stroke="none" />
          </svg>
        );
      case "gamer-chair":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Headrest / Pillows */}
            <rect x="40" y="12" width="20" height="9" rx="3" fill="#FE734A" stroke="none" />
            <path
              d="M34,16 L66,16 C68,16 70,22 68,26 L64,48 C68,52 68,60 62,64 L38,64 C32,60 32,52 36,48 L32,26 C30,22 32,16 34,16 Z"
              stroke="white"
              strokeWidth="2"
              fill="#1A1A1A"
            />
            {/* Lateral wings accents */}
            <path d="M36,26 L39,46" stroke="#FE734A" strokeWidth="2" strokeLinecap="round" />
            <path d="M64,26 L61,46" stroke="#FE734A" strokeWidth="2" strokeLinecap="round" />
            {/* Seat */}
            <rect
              x="28"
              y="64"
              width="44"
              height="8"
              rx="3"
              stroke="white"
              strokeWidth="2"
              fill="#FE734A"
              fillOpacity="0.15"
            />
            {/* Armrests */}
            <path d="M24,46 L24,58 L28,64" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M76,46 L76,58 L72,64" stroke="white" strokeWidth="2" strokeLinecap="round" />
            {/* Base & Wheels */}
            <line x1="50" y1="72" x2="50" y2="84" stroke="white" strokeWidth="3" />
            <path d="M26,88 L50,84 L74,88" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="26" cy="90" r="2" fill="#FE734A" stroke="none" />
            <circle cx="50" cy="90" r="2" fill="#FE734A" stroke="none" />
            <circle cx="74" cy="90" r="2" fill="#FE734A" stroke="none" />
          </svg>
        );
      case "office-chair":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Mesh Backrest */}
            <path d="M34,18 C34,15 66,15 66,18 L64,56 C64,60 36,60 36,56 Z" stroke="white" strokeWidth="2" fill="#1A1A1A" />
            <line x1="42" y1="24" x2="58" y2="24" stroke="#FE734A" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="40" y1="32" x2="60" y2="32" stroke="white" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="40" y1="40" x2="60" y2="40" stroke="white" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="42" y1="48" x2="58" y2="48" stroke="#FE734A" strokeWidth="1.5" strokeLinecap="round" />
            {/* Seat cushion */}
            <rect x="30" y="60" width="40" height="8" rx="3" stroke="white" strokeWidth="2" fill="#FE734A" fillOpacity="0.2" />
            {/* Armrests */}
            <path d="M26,44 L32,44 L32,60" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <path d="M74,44 L68,44 L68,60" stroke="white" strokeWidth="2" strokeLinecap="round" />
            {/* Hydraulic cylinder & 5-star base */}
            <line x1="50" y1="68" x2="50" y2="82" stroke="white" strokeWidth="3" />
            <path d="M28,88 L50,82 L72,88" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="28" cy="90" r="2" fill="white" stroke="none" />
            <circle cx="72" cy="90" r="2" fill="white" stroke="none" />
            <circle cx="50" cy="89" r="2" fill="#FE734A" stroke="none" />
          </svg>
        );
      case "monitor":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Screen */}
            <path
              d="M10,25 C40,22 60,22 90,25 L88,60 C60,57 40,57 12,60 Z"
              fill="#FE734A"
              fillOpacity="0.1"
              stroke="white"
              strokeWidth="2"
            />
            {/* Screen Bezel Accent */}
            <path d="M12,28 C40,25 60,25 88,28" stroke="#FE734A" strokeWidth="1.5" />
            {/* Stand */}
            <path d="M46,58 L42,80 L58,80 L54,58" stroke="white" strokeWidth="2" />
            <path d="M30,82 L70,82" stroke="white" strokeWidth="2.5" />
          </svg>
        );
      case "headset":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Headband */}
            <path d="M22,50 C22,25 78,25 78,50" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M26,46 C26,28 74,28 74,46" stroke="#FE734A" strokeWidth="1.5" strokeLinecap="round" />
            {/* Left Ear Cup */}
            <rect x="14" y="44" width="12" height="24" rx="6" fill="#1A1A1A" stroke="white" strokeWidth="2" />
            <rect x="21" y="48" width="3" height="16" rx="1.5" fill="#FE734A" />
            {/* Right Ear Cup */}
            <rect x="74" y="44" width="12" height="24" rx="6" fill="#1A1A1A" stroke="white" strokeWidth="2" />
            <rect x="76" y="48" width="3" height="16" rx="1.5" fill="#FE734A" />
            {/* Microphone */}
            <path d="M20,64 C20,76 36,78 40,74" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="41" cy="73" r="3" fill="#FE734A" stroke="none" />
          </svg>
        );
      case "microphone":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Microphone Capsule */}
            <rect x="40" y="16" width="20" height="34" rx="10" stroke="white" strokeWidth="2" fill="#1A1A1A" />
            {/* Grille pattern */}
            <line x1="40" y1="28" x2="60" y2="28" stroke="#FE734A" strokeWidth="1.5" />
            <line x1="43" y1="22" x2="57" y2="22" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="43" y1="34" x2="57" y2="34" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
            <line x1="43" y1="40" x2="57" y2="40" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
            {/* Status light */}
            <circle cx="50" cy="44" r="2" fill="#FE734A" stroke="none" />
            {/* U-Shape Mount */}
            <path d="M32,36 C32,58 68,58 68,36" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            {/* Stand Stem & Base */}
            <line x1="50" y1="56" x2="50" y2="82" stroke="white" strokeWidth="3" />
            <ellipse cx="50" cy="84" rx="20" ry="5" stroke="white" strokeWidth="2" fill="#FE734A" fillOpacity="0.1" />
            <circle cx="50" cy="84" r="3" fill="#FE734A" stroke="none" />
          </svg>
        );
      case "keyboard":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Keyboard Frame */}
            <rect x="10" y="32" width="80" height="36" rx="4" fill="#1A1A1A" stroke="white" strokeWidth="2.5" />
            {/* Keys grid layout */}
            <rect x="16" y="38" width="8" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="28" y="38" width="8" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="40" y="38" width="8" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="52" y="38" width="8" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="64" y="38" width="8" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect x="76" y="38" width="8" height="6" rx="1" fill="#FE734A" stroke="none" />

            <rect x="16" y="48" width="12" height="6" rx="1" stroke="white" strokeWidth="1.2" />
            <rect
              x="32"
              y="48"
              width="36"
              height="6"
              rx="1"
              stroke="white"
              strokeWidth="1.2"
              fill="#FE734A"
              fillOpacity="0.1"
            />
            <rect x="72" y="48" width="12" height="6" rx="1" stroke="white" strokeWidth="1.2" />
          </svg>
        );
      case "mouse":
        return (
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full text-[#FE734A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            {/* Mouse Body */}
            <path
              d="M30,55 C30,30 70,30 70,55 C70,75 62,85 50,85 C38,85 30,75 30,55 Z"
              fill="#1A1A1A"
              stroke="white"
              strokeWidth="2"
            />
            {/* Center Split Line */}
            <line x1="50" y1="31" x2="50" y2="52" stroke="white" strokeWidth="1.5" />
            {/* Scroll Wheel */}
            <rect x="48" y="38" width="4" height="8" rx="2" fill="#FE734A" stroke="none" />
            {/* Lateral grip textures */}
            <path d="M32,55 C34,60 34,70 32,75" stroke="#FE734A" strokeWidth="1.5" />
            <path d="M68,55 C66,60 66,70 68,75" stroke="#FE734A" strokeWidth="1.5" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getWhatsAppQuery = (itemName: string) => {
    return `https://wa.me/555421065406?text=Ol%C3%A1!%20Estou%20no%20site%20da%20Joe%20Tech%20e%20gostaria%20de%20consultar%20op%C3%A7%C3%B5es%20e%20valores%20de%20"${encodeURIComponent(
      itemName
    )}".`;
  };

  return (
    <section id="produtos" className="bg-[#1A1A1A] py-20 md:py-28 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              O que você <span className="text-[#FE734A]">procura?</span>
            </h2>
            <div className="w-12 h-1 bg-[#FE734A] mt-4 rounded-full skew-slanted" />
          </div>
        </div>

        {/* 3-Column Responsive Grid (3 em cima, 3 embaixo, até completar todos) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <motion.div
              key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-[#262626] border border-white/5 rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#FE734A]/40 hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1 group"
              >
                <div>
                  {/* Category badge */}
                  <span className="text-[10px] font-extrabold tracking-widest text-[#FE734A] uppercase bg-[#FE734A]/10 border border-[#FE734A]/20 px-2.5 py-1 rounded-md">
                    {item.category}
                  </span>

                  {/* Graphic Area (SVG illustrations) */}
                  <div className="w-full aspect-[4/3] sm:aspect-square bg-[#1A1A1A]/40 rounded-lg border border-white/5 my-5 flex items-center justify-center p-8 group-hover:bg-[#1A1A1A]/60 transition-colors duration-300 relative">
                    <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#FE734A]/10 rounded-full blur-xl" />
                    </div>
                    <div className="w-28 h-28 sm:w-36 sm:h-36 relative z-10 group-hover:scale-105 transition-transform duration-300">
                      {getProductSvg(item.svgType)}
                    </div>
                  </div>

                  {/* Item title */}
                  <h3 className="text-xl font-bold text-white mb-2 leading-snug group-hover:text-[#FE734A] transition-colors duration-200">
                    {item.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#A6A6A6] font-medium leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Consult button */}
                <a
                  href={getWhatsAppQuery(item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FE734A]/10 hover:bg-[#FE734A] text-[#FE734A] hover:text-white py-3.5 rounded-md font-bold text-sm border border-[#FE734A]/30 hover:border-[#FE734A] transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-lg hover:shadow-[#FE734A]/20"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  Consultar no WhatsApp
                </a>
              </motion.div>
            ))}
        </div>

        {/* Disclaimer & See all CTA */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs sm:text-sm text-[#A6A6A6] font-medium text-left">
            * Atendimento personalizado, orçamentos sob medida e entrega rápida em Erechim e região.
          </p>

          <a
            href="https://wa.me/555421065406?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20especialista%20da%20Joe%20Tech%20para%20tirar%20d%C3%BAvidas."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-6 py-3 rounded-md font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-md shadow-[#FE734A]/10"
          >
            Falar com um Especialista
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
