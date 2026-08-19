"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Início", href: "#inicio" },
    { label: "Produtos", href: "#produtos" },
    { label: "Serviços", href: "#servicos" },
    { label: "Para Empresas", href: "#empresas" },
    { label: "A Joe Tech", href: "#sobre" },
    { label: "Lojas", href: "#lojas" },
    { label: "Contato", href: "#contato" },
  ];

  const whatsappUrl = "https://wa.me/555421065406?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20a%20equipe%20da%20Joe%20Tech!";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1A1A1A]/85 backdrop-blur-md border-b border-[#FE734A]/10 shadow-lg shadow-black/20 py-3"
            : "bg-[#1A1A1A] border-b border-white/5 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center">
              <Logo className="h-9" />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[#A6A6A6] hover:text-white text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-[-6px] left-0 w-0 h-[2px] bg-[#FE734A] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* WhatsApp CTA Button */}
            <div className="hidden lg:block">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-5 py-2.5 rounded-md font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md shadow-[#FE734A]/10 hover:shadow-[#FE734A]/25"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                Falar no WhatsApp
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="text-white hover:text-[#FE734A] p-2 transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#1A1A1A] border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                <nav className="flex flex-col gap-4">
                  {menuItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-[#A6A6A6] hover:text-white text-base font-medium py-1 transition-colors border-b border-white/5"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-center gap-2 bg-[#FE734A] hover:bg-[#e65f37] text-white px-4 py-3 rounded-md font-semibold text-base transition-colors"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    Falar no WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
