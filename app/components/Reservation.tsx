'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Reservation submitted:', formData);
    setIsSubmitted(true);
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2' });
    }, 3000);
  };

  return (
    <section id="reservation" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent">
            Zarezerwuj Swoje Miejsce
          </h2>
          <p className="text-xl text-gray-300">Zabezpiecz swoje miejsce w raju</p>
        </motion.div>

        <motion.div
          className="bg-deep-black/50 backdrop-blur-sm rounded-lg p-8 border border-dark-purple"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {isSubmitted ? (
            <motion.div
              className="text-center py-12"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-serif font-bold text-neon-pink mb-2">Rezerwacja Potwierdzona!</h3>
              <p className="text-gray-300">Skontaktujemy się z Tobą wkrótce, aby potwierdzić szczegóły rezerwacji.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Imię i Nazwisko
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white placeholder-gray-400"
                  placeholder="Twoje imię"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white placeholder-gray-400"
                  placeholder="twoj@email.pl"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Telefon
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white placeholder-gray-400"
                  placeholder="+48 123 456 789"
                />
              </div>
              <div>
                <label htmlFor="guests" className="block text-sm font-medium text-gray-300 mb-2">
                  Liczba Gości
                </label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white"
                >
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num} value={num.toString()}>{num} {num === 1 ? 'Gość' : 'Gości'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white"
                />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-gray-300 mb-2">
                  Godzina
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-dark-purple/50 border border-dark-purple rounded-lg focus:border-neon-pink focus:outline-none text-white"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-neon-pink hover:bg-pink-600 text-black font-semibold py-4 px-8 rounded-lg transition-colors duration-300 text-lg"
                >
                  Zarezerwuj Stolik
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}