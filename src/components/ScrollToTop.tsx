'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleActivity = () => {
      // 1. Calculate if we are more than halfway down the page
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight;
      const windowHeight = window.innerHeight;
      
      const isPastHalfway = scrollY > (totalHeight - windowHeight) / 2;

      if (isPastHalfway) {
        // 2. We are past halfway! Show the button.
        setIsVisible(true);
        
        // 3. Clear the old timer and start a new 3-second countdown
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setIsVisible(false); // Hide after 3 seconds of inactivity
        }, 3000);
      } else {
        // Hide instantly if we scroll back up to the top half
        setIsVisible(false);
      }
    };

    // Listen for any type of user interaction
    window.addEventListener('scroll', handleActivity);
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('touchstart', handleActivity);

    // Cleanup listeners when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
      clearTimeout(timeoutId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          onClick={scrollToTop}
          // The Glassmorphism styling happens here!
          className="fixed bottom-8 right-6 md:right-12 z-50 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white/50 shadow-2xl hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            // This class makes the arrow bump up slightly when you hover over the button
            className="h-5 w-5 transform group-hover:-translate-y-1 transition-transform duration-300" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}