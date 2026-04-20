'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Anna K.',
    text: 'Absolutnie urzekające doświadczenie. Koktajle są boskie, a atmosfera to czysty luksus.',
    rating: 5
  },
  {
    name: 'Marek W.',
    text: 'Little Hell Club przedefiniował moje wyobrażenie o życiu nocnym. Każda wizyta wydaje się podróżą do innego świata.',
    rating: 5
  },
  {
    name: 'Ewa L.',
    text: 'Uwaga na szczegóły i ekskluzywność sprawiają, że to miejsce jest naprawdę wyjątkowe. Gorąco polecam.',
    rating: 5
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-4 bg-dark-purple/20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-serif font-bold mb-12 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Co Mówią Nasi Goście
        </motion.h2>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * 100}%` }}
            transition={{ duration: 0.5 }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="w-full flex-shrink-0 px-4">
                <motion.div
                  className="bg-deep-black/50 backdrop-blur-sm rounded-lg p-8 border border-dark-purple"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-neon-pink text-2xl">★</span>
                    ))}
                  </div>
                  <blockquote className="text-lg text-gray-300 mb-6 italic">
                    "{testimonial.text}"
                  </blockquote>
                  <cite className="text-neon-pink font-semibold text-xl">- {testimonial.name}</cite>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-neon-pink' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}