"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/555421065406?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20equipe%20da%20Joe%20Tech.";

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 bg-[#FE734A] text-white p-4 rounded-full shadow-2xl shadow-[#FE734A]/30 flex items-center justify-center cursor-pointer hover:bg-[#e65f37] border border-white/10"
      aria-label="Falar pelo WhatsApp"
    >
      {/* Outer pulse effect */}
      <span className="absolute inset-0 rounded-full bg-[#FE734A] animate-ping opacity-25 -z-10" />
      <MessageSquare className="w-6 h-6 fill-current" />
    </motion.a>
  );
}
