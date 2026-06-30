'use client';
import { motion, AnimatePresence } from 'framer-motion'; // Added AnimatePresence for the mobile menu
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // New state for mobile menu

  // Scrollspy Logic
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' } 
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Helper function to handle smooth scrolling to sections
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false); // Automatically close the mobile menu when a link is clicked!
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper for applying the active underline and color styling
  const navLinkClass = (sectionName: string) => `
    transition-colors font-bold tracking-widest uppercase text-xs pb-1
    ${activeSection === sectionName 
      ? 'text-[#FFD167] border-b border-[#FFD167]' 
      : 'text-white/70 hover:text-white border-b border-transparent'}
  `;

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 lg:px-24 py-6 backdrop-blur-md bg-[#1C0004]/70 border-b border-white/5"
    >
      <a href="#hero" onClick={(e) => scrollTo(e, 'hero')} className="relative w-56 h-16 flex items-center">
        <Image 
          src="https://res.cloudinary.com/di04amjly/image/upload/v1776195577/Livelyflint_Studios_logo_design_1_cwgf8p.png" 
          alt="Livelyflint Studios Logo"
          fill
          priority
          className="object-contain object-left" 
        />
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <a href="#about" onClick={(e) => scrollTo(e, 'about')} className={navLinkClass('about')}>About</a>
        <a href="#services" onClick={(e) => scrollTo(e, 'services')} className={navLinkClass('services')}>Services</a>
        <a href="#work" onClick={(e) => scrollTo(e, 'work')} className={navLinkClass('work')}>Work</a>
        <a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className={navLinkClass('contact')}>Contact</a>
      </nav>

      {/* Call to Action (Desktop) */}
      <div className="hidden md:block">
        <button 
          onClick={(e) => scrollTo(e, 'contact')}
          className="px-6 py-2 bg-white/5 border border-white/10 text-white text-xs font-bold tracking-widest uppercase rounded-sm hover:bg-gradient-to-r hover:from-[#FFD167] hover:to-[#DB3B53] hover:text-[#1C0004] hover:border-transparent transition-all duration-300"
        >
          Inquire
        </button>
      </div>

      {/* Mobile Menu Toggle Button */}
      <button 
        className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <motion.span 
          animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          className="w-6 h-[2px] bg-white block transition-transform"
        ></motion.span>
        <motion.span 
          animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
          className="w-6 h-[2px] bg-white block transition-opacity"
        ></motion.span>
        <motion.span 
          animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          className="w-6 h-[2px] bg-white block transition-transform"
        ></motion.span>
      </button>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#140003] border-b border-white/10 p-6 flex flex-col gap-6 md:hidden shadow-2xl"
          >
            <a href="#about" onClick={(e) => scrollTo(e, 'about')} className={navLinkClass('about')}>About</a>
            <a href="#services" onClick={(e) => scrollTo(e, 'services')} className={navLinkClass('services')}>Services</a>
            <a href="#work" onClick={(e) => scrollTo(e, 'work')} className={navLinkClass('work')}>Work</a>
            <a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className={navLinkClass('contact')}>Contact</a>
            
            <button 
              onClick={(e) => scrollTo(e, 'contact')}
              className="mt-4 w-full py-4 bg-gradient-to-r from-[#FFD167] to-[#DB3B53] text-[#1C0004] font-bold tracking-widest uppercase text-xs rounded-sm"
            >
              Inquire
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}