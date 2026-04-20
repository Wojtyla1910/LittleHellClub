'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-deep-black/90 backdrop-blur-md' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="text-2xl font-serif font-bold text-neon-pink">
            Little Hell Club
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="#about" className="text-white hover:text-neon-pink transition-colors">
              O Nas
            </Link>
            <Link href="#menu" className="text-white hover:text-neon-pink transition-colors">
              Menu
            </Link>
            <Link href="#gallery" className="text-white hover:text-neon-pink transition-colors">
              Galeria
            </Link>
            <Link href="#contact" className="text-white hover:text-neon-pink transition-colors">
              Kontakt
            </Link>
          </div>
          <Link
            href="#reservation"
            className="bg-neon-pink hover:bg-pink-600 text-black font-semibold py-2 px-4 rounded-full transition-colors duration-300"
          >
            Rezerwacja
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}