'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent">
            Znajdź Nas
          </h2>
          <p className="text-xl text-gray-300">Położony w sercu Polski</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-serif font-bold text-neon-pink mb-2">Adres</h3>
                <p className="text-gray-300">ul. Lipowa 123<br />Białystok, Polska 00-001</p>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-neon-pink mb-2">Godziny Otwarcia</h3>
                <div className="text-gray-300 space-y-1">
                  <p>Poniedziałek - Czwartek: 18:00 - 02:00</p>
                  <p>Piątek - Sobota: 18:00 - 04:00</p>
                  <p>Niedziela: 20:00 - 24:00</p>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-neon-pink mb-2">Kontakt</h3>
                <p className="text-gray-300">Telefon: +48 123 456 789</p>
                <p className="text-gray-300">Email: info@littlehellclub.pl</p>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-neon-pink mb-2">Śledź Nas</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-2xl">📘</a>
                  <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-2xl">📷</a>
                  <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-2xl">🐦</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="aspect-square bg-dark-purple/50 rounded-lg overflow-hidden"
          >
            {/* Google Maps embed */}
<div className="w-full h-full">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19149.88528063507!2d23.12582653299155!3d53.13289061171207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ffc052c17aff5%3A0xe319097477ab8ca!2sLittle%20Hell%20Pub%20%26%20Cocktail%20Bar!5e0!3m2!1spl!2spl!4v1776675537728!5m2!1spl!2spl"
    className="w-full h-full border-0"
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}