"use client";

import React from "react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Produtos", href: "#produtos" },
    { label: "Serviços", href: "#servicos" },
    { label: "Empresas", href: "#empresas" },
    { label: "A Joe Tech", href: "#sobre" },
    { label: "Contato", href: "#contato" },
  ];

  const serviceLinks = [
    { label: "Games", href: "#produtos" },
    { label: "Informática", href: "#produtos" },
    { label: "Assistência Técnica", href: "#servicos" },
    { label: "Soluções Empresariais", href: "#empresas" },
  ];

  const storeLinks = [
    { label: "Master Sonda Shopping", href: "#lojas" },
    { label: "Centro", href: "#lojas" },
  ];

  return (
    <footer className="bg-[#1A1A1A] text-white pt-16 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative subtle top line in orange */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FE734A]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <Logo className="h-9 justify-start" />
            <p className="text-sm text-[#A6A6A6] font-medium leading-relaxed max-w-sm">
              O ponto de encontro dos gamers de Erechim.
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-sm font-extrabold tracking-widest text-[#FE734A] uppercase mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#A6A6A6] hover:text-white text-sm font-semibold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links Column */}
          <div className="lg:col-span-3 text-left">
            <h4 className="text-sm font-extrabold tracking-widest text-[#FE734A] uppercase mb-4">
              Serviços
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#A6A6A6] hover:text-white text-sm font-semibold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stores Links Column */}
          <div className="lg:col-span-2 text-left">
            <h4 className="text-sm font-extrabold tracking-widest text-[#FE734A] uppercase mb-4">
              Lojas
            </h4>
            <ul className="space-y-2">
              {storeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#A6A6A6] hover:text-white text-sm font-semibold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-xs text-[#A6A6A6] font-medium">
            © {currentYear} Joe Tech. Todos os direitos reservados.
          </p>
          <p className="text-xs text-[#A6A6A6]/50 font-semibold tracking-wider uppercase">
            Erechim — Rio Grande do Sul
          </p>
        </div>

      </div>
    </footer>
  );
}
