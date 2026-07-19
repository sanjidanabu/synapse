"use client";
import Image from "next/image";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonials = [
    { name: "Anisur Rahman", role: "AI Research Fellow", quote: "Using the AI matchmaker, I found a React expert who helped me build my model's dashboard in exchange for NLP training. Incredible experience!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80" },
    { name: "Sarah Taylor", role: "Lead UI Designer", quote: "I wanted to learn Next.js state management. Connected with a senior developer instantly. The automated matching was flawless.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80" }
  ];

  return (
    <section className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/30 border border-slate-900 p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-400">Trusted By Builders</span>
              <h2 className="text-3xl font-bold tracking-tight text-white mt-2">What Our Members Say</h2>
              <div className="flex gap-2 mt-6">
                <button onClick={() => setActive(active === 0 ? testimonials.length - 1 : active - 1)} className="p-2 border border-slate-800 rounded-lg text-slate-400 hover:text-white"><FiChevronLeft /></button>
                <button onClick={() => setActive(active === testimonials.length - 1 ? 0 : active + 1)} className="p-2 border border-slate-800 rounded-lg text-slate-400 hover:text-white"><FiChevronRight /></button>
              </div>
            </div>
            <div className="relative min-h-36px flex items-center">
              {testimonials.map((test, i) => i === active && (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="absolute inset-0 flex flex-col justify-between">
                  <p className="text-slate-300 italic text-sm md:text-base">{test.quote}</p>
                  <div className="flex items-center gap-3 mt-4">
                    <Image className="h-10 w-10 rounded-full object-cover" src={test.avatar} alt={test.name} width={40} height={40} />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">{test.name}</h4>
                      <p className="text-[11px] text-slate-500">{test.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}