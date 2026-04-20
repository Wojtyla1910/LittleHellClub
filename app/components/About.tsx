'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent">
              Noc Rozkoszy
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Witaj w Little Hell Club, gdzie wyrafinowanie spotyka się z grzesznością w sercu Polski.
              Nasz ekskluzywny bar koktajlowy oferuje niezrównane doświadczenie nocne, stworzone dla tych,
              którzy szukają czegoś wyjątkowego. Zanurz się w atmosferze luksusu i tajemnicy,
              gdzie każdy łyk opowiada historię, a każda chwila staje się niezapomniana.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Od sygnaturowych kreacji naszych mistrzów miksologii po intymną atmosferę naszego salonu VIP,
              Little Hell Club to coś więcej niż bar—jest to ucieczka, celebracja, sekret dzielony
              wśród nielicznych wybrańców.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-dark-purple to-deep-black rounded-lg overflow-hidden">
              {/* Placeholder for image */}
              <div className="w-full h-full flex items-center justify-center text-neon-pink text-6xl">
                🍸
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-neon-pink rounded-full opacity-20"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}