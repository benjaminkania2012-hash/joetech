"use client";

import React from "react";
import { Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  source: string;
}

export default function Reviews() {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Jean Carlos",
      rating: 5,
      text: "Conheci a loja recentemente, o espaço é bem completo, com excelente variedade de produtos, e o atendimento foi impecável. Fui atendido pelo Guilherme, que foi extremamente atencioso e prestativo. Recomendo!",
      source: "Google Avaliações",
    },
    {
      id: 2,
      name: "Yassanan Macioroski",
      rating: 5,
      text: "Ótimo atendimento, tiraram todas as minhas dúvidas quanto aos produtos que eu adquiri. Com certeza comprarei lá novamente.",
      source: "Local Guide • Google",
    },
    {
      id: 3,
      name: "Luiz Pereira",
      rating: 5,
      text: "Recomendo hoje sempre a melhor loja da cidade em produtos para computador gamer muito bom mesmo os produtos em si recomendo hoje e sempre e agradeço a todos abraço",
      source: "Google Avaliações",
    },
  ];

  return (
    <section className="bg-white py-20 md:py-28 relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold text-[#FE734A] tracking-widest uppercase">
            AVALIAÇÕES DE CLIENTES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            Quem conhece, recomenda.
          </h2>
          <p className="text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
            Depoimentos reais de clientes que confiam na qualidade de nossos produtos e assistência técnica.
          </p>
          <div className="w-16 h-1 bg-[#FE734A] mx-auto mt-4 rounded-full skew-slanted" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 border border-gray-100 rounded-xl p-8 flex flex-col justify-between text-left relative group hover:border-[#FE734A]/30 hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Five Stars */}
                <div className="flex items-center gap-1 mb-4 text-[#FE734A]">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-gray-600 font-medium italic leading-relaxed mb-6">
                  "{review.text}"
                </p>
              </div>

              {/* Author & Source */}
              <div className="pt-4 border-t border-gray-150 flex items-center justify-between mt-auto">
                <span className="text-sm font-bold text-[#1A1A1A]">
                  {review.name}
                </span>
                <span className="text-[10px] font-extrabold text-gray-400 tracking-wider uppercase">
                  {review.source}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Write Review / Google Link */}
        <div className="text-center">
          <a
            href="https://www.google.com/search?q=Joe+Tech+Erechim+avaliacoes#lrd=0x94e3138b9c15466b:0x88a8e5d7541e84e9,3,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1A1A1A] hover:bg-[#FE734A] text-white px-6 py-3 rounded-md font-bold text-xs sm:text-sm transition-all duration-300 shadow-md shadow-black/5 active:scale-[0.98]"
          >
            <MessageSquare className="w-4 h-4" />
            Avaliar no Google
          </a>
        </div>
      </div>
    </section>
  );
}
