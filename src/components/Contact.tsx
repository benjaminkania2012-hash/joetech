"use client";

import React from "react";
import { MessageSquare, Phone } from "lucide-react";
import { motion } from "framer-motion";

// Custom inline SVG icons for 100% compatibility and portability
const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Contact() {
  const whatsappUrl = "https://wa.me/555421065406?text=Ol%C3%A1!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida%20ou%20fazer%20um%20or%C3%A7amento%20com%20a%20Joe%20Tech.";

  return (
    <section id="contato" className="bg-[#FE734A] py-16 md:py-24 relative overflow-hidden">
      {/* Background visual geometric grid for corporate/gamer vibe */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 border-2 border-black -skew-x-12 transform translate-x-20 -translate-y-20" />
        <div className="absolute bottom-0 left-0 w-96 h-96 border-2 border-black -skew-x-12 transform -translate-x-20 translate-y-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {/* Main Headings */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-[#1A1A1A] tracking-tight uppercase">
              Precisa de tecnologia?
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-[#1A1A1A] tracking-wide">
              Fale com a equipe Joe Tech.
            </p>
          </motion.div>

          {/* Large Telephone Display */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-3 bg-black/5 hover:bg-black/10 px-8 py-4 rounded-xl border border-black/10 transition-colors duration-200"
          >
            <Phone className="w-6 h-6 text-[#1A1A1A]" />
            <span className="text-2xl sm:text-3xl font-black text-[#1A1A1A] tracking-wider font-mono">
              (54) 2106-5406
            </span>
          </motion.div>

          {/* WhatsApp CTA Action button (Black style) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pt-2"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#1A1A1A] hover:bg-black text-white px-8 py-4 rounded-md font-extrabold text-base sm:text-lg transition-all duration-200 hover:-translate-y-0.5 shadow-xl shadow-black/20"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              Falar pelo WhatsApp
            </a>
          </motion.div>

          {/* Social Links Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-6 pt-6 border-t border-black/10 max-w-sm mx-auto"
          >
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-black/5 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FE734A] rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-black/5 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FE734A] rounded-full transition-all duration-300 hover:scale-110"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-5 h-5" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-black/5 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#FE734A] rounded-full transition-all duration-300 hover:scale-110"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
