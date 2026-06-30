'use client';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id='about' className="py-24 px-6 md:px-16 lg:px-24 bg-[#140003]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column: Text Content */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-[#FFD167] text-xs font-bold tracking-widest uppercase mb-4">
            Our Visionary
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-[1.1]">
            Architectural Integrity & Vision
          </h2>
          
          <div className="space-y-6 text-white/70 text-lg leading-relaxed">
            <p>
              Led by Alagbe Faithfulness I. (ARC.), Livelyflint Studios is founded on the principle that architecture is the silent language of progress. We don't just build structures; we curate environments that inspire and function with effortless precision.
            </p>
            <p>
              Our approach combines technical rigour with artistic fluidity, ensuring every project—from residential havens to commercial hubs—is a testament to durability and design excellence.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#FFD167] to-[#DB3B53]"></div>
            <p className="text-white/90 font-medium italic">
              Alagbe Faithfulness I. — Principal Architect
            </p>
          </div>
        </motion.div>

        {/* Right Column: Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full aspect-[4/5] lg:aspect-square bg-[#1C0004] overflow-hidden rounded-sm border border-white/5"
        >
          {/* Placeholder for the portrait or studio image */}
          <div className="absolute inset-0 bg-neutral-800/30 animate-pulse"></div>
          
          {/* Updated Image Tag: Full color on mobile, hover effect isolated to desktop */}
          <img 
            src="https://res.cloudinary.com/di04amjly/image/upload/v1776453210/faithfulness_z45x5s.png" 
            alt="Alagbe Faithfulness I." 
            className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 opacity-100 mix-blend-normal md:opacity-80 md:mix-blend-luminosity md:hover:opacity-100 md:hover:mix-blend-normal"
          />
        </motion.div>

      </div>
    </section>
  );
}