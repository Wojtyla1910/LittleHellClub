'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const images = [
  { id: 1, src: '/placeholder1.jpg', alt: 'Cocktail bar interior' },
  { id: 2, src: '/placeholder2.jpg', alt: 'Signature cocktail' },
  { id: 3, src: '/placeholder3.jpg', alt: 'VIP lounge' },
  { id: 4, src: '/placeholder4.jpg', alt: 'Nightlife atmosphere' },
  { id: 5, src: '/placeholder5.jpg', alt: 'Bartender at work' },
  { id: 6, src: '/placeholder6.jpg', alt: 'Cocktail close-up' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  return (
    <section id="gallery" className="py-20 px-4 bg-dark-purple/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent">
            Galeria
          </h2>
          <p className="text-xl text-gray-300">Spojrzenie na nasz świat</p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              className="break-inside-avoid cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(image)}
            >
              <div className="bg-gradient-to-br from-dark-purple to-deep-black rounded-lg overflow-hidden aspect-square flex items-center justify-center text-neon-pink text-4xl hover:shadow-lg hover:shadow-neon-pink/20 transition-all duration-300">
                🖼️
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="max-w-4xl max-h-full"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
            >
              <div className="bg-gradient-to-br from-dark-purple to-deep-black rounded-lg overflow-hidden aspect-square flex items-center justify-center text-neon-pink text-8xl">
                🖼️
              </div>
              <button
                className="absolute top-4 right-4 text-white text-2xl hover:text-neon-pink"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}