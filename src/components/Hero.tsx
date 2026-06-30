'use client'; 

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id = 'hero'className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-16 lg:px-24 pt-24 overflow-hidden">
      
      {/* 1. The Background Image (-z-10 puts it at the very back) */}
      <Image
        src="https://res.cloudinary.com/di04amjly/image/upload/v1776194322/Minimalist_interior_with_soft_lighting_sbakrl.png" 
        alt="Livelyflint Studios Architecture"
        fill
        priority
        className="object-cover object-center -z-10"
      />

      {/* 2. Background overlay gradient (z-0 puts it above the image but below text) */}
      {/* Tweaked the gradient slightly so the image bleeds through beautifully on the right side */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1C0004] via-[#1C0004]/80 to-[#1C0004]/20 z-0" />
      
      <div className="relative z-10 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1]"
        >
          Thoughtful.<br />
          Functional.<br />
          Buildable.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl max-w-lg text-white/70"
        >
          Delivering compelling design solutions from concept to completion. We bridge the gap between architectural imagination and structural reality.
        </motion.p>

        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 px-8 py-4 bg-gradient-to-r from-[#FFD167] to-[#DB3B53] text-[#1C0004] font-bold tracking-wider uppercase text-sm rounded-sm hover:opacity-90 transition-opacity"
        >
          Explore Our Projects
        </motion.button>
      </div>
    </section>
  );
}