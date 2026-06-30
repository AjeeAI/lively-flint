'use client';
import { motion } from 'framer-motion';

const projects = [
  { 
    id: 1, 
    title: "Modernist Villa", 
    span: "md:col-span-2 md:row-span-2",
    image: "https://res.cloudinary.com/di04amjly/image/upload/v1776191784/Modern_villa_at_twilight_with_pool_jinb2u.png"
  },
  { 
    id: 2, 
    title: "Corporate HQ", 
    span: "md:col-span-1 md:row-span-2",
    image: "https://res.cloudinary.com/di04amjly/image/upload/v1776192678/Futuristic_corporate_headquarters_in_sunlight_m1wbiv.png" 
  },
  { 
    id: 3, 
    title: "Urban Pavilion", 
    span: "md:col-span-1 md:row-span-1",
    image: "https://res.cloudinary.com/di04amjly/image/upload/v1776193120/Modern_pavilion_in_a_vibrant_city_plaza_asuhxm.png" 
  },
  { 
    id: 4, 
    title: "Eco Residence", 
    span: "md:col-span-2 md:row-span-1",
    image: "https://res.cloudinary.com/di04amjly/image/upload/v1776193318/Eco-friendly_home_in_forest_retreat_exvu5m.png" 
  },
];

export default function Work() {
  return (
    <section id='work' className="py-24 px-6 md:px-16 lg:px-24 bg-[#1C0004]">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Selected Works</h2>
      </motion.div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[300px] gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`relative group overflow-hidden bg-neutral-900 rounded-sm cursor-pointer ${project.span}`}
          >
            {/* Image - Fully opaque on mobile, dims on desktop until hovered */}
            <img 
              src={project.image}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 md:group-hover:scale-105 opacity-100 md:opacity-80 md:group-hover:opacity-100"
            />
            
            {/* Hover Overlay - Always visible on mobile, hidden on desktop until hovered */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C0004]/90 via-[#1C0004]/20 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              
              {/* Title - Static on mobile, translates up on hover for desktop */}
              <h3 className="text-2xl font-bold text-white transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                {project.title}
              </h3>
              
              {/* View Project Text - Static on mobile, translates up on hover for desktop */}
              <p className="text-[#FFD167] mt-2 transform translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500 delay-75 uppercase text-xs tracking-widest font-bold">
                View Project
              </p>
              
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 flex justify-center">
         <button className="px-8 py-4 border border-white/20 text-white font-bold tracking-wider uppercase text-sm rounded-sm hover:bg-white hover:text-[#1C0004] transition-colors">
          View All Projects
        </button>
      </div>
    </section>
  );
}