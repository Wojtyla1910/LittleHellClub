'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const cocktails = [
  // SHOOTY
  {
    name: 'Kiwiki',
    price: '39,00 zł',
    ingredients: 'Kiwi / spirytus / zielone jabłko / gruszka / red bull energy drink',
    category: 'shooty'
  },
  {
    name: 'Truskawkowe',
    price: '39,00 zł',
    ingredients: 'Truskawki / spirytus / róża / żurawina',
    category: 'shooty'
  },
  {
    name: 'Letniaczki!',
    price: '39,00 zł',
    ingredients: 'Owoce tropikalne / spirytus / ananas / brzoskwinia / pianka pornstar',
    category: 'shooty'
  },
  {
    name: 'Red Diablo',
    price: '39,00 zł',
    ingredients: 'Spirytus / soplica truskawkowa / red bull energy drink',
    category: 'shooty'
  },
  {
    name: 'Aloesiaki',
    price: '40,00 zł',
    ingredients: 'Spirytus / aloes / miód / cytrusy',
    category: 'shooty'
  },
  // ALCOHOL FREE COCKTAILS
  {
    name: 'Pick Me Up!',
    price: '21,00 zł',
    ingredients: 'Red bull energy drink / kiwi / zielone jabłko / cytryna',
    category: 'alcohol-free'
  },
  {
    name: 'Aperol Spritz 0%',
    price: '23,00 zł',
    ingredients: 'Alita 0% / syrop aperol / woda gazowana',
    category: 'alcohol-free'
  },
  {
    name: 'Hugo Cocktail 0%',
    price: '23,00 zł',
    ingredients: 'Alita 0% / limonka / mięta / czarny bez',
    category: 'alcohol-free'
  },
  {
    name: 'Cold Brew & Tonic',
    price: '23,00 zł',
    ingredients: 'Kawa cold brew / tonic schweppes',
    category: 'alcohol-free'
  },
  {
    name: 'Mojito Virgin',
    price: '21,00 zł',
    ingredients: 'Limonka / mięta / cukier / woda gazowana',
    category: 'alcohol-free'
  },
  {
    name: 'Regen',
    price: '23,00 zł',
    ingredients: 'Sok z brzozy / ogórek / mięta / alita 0% / pianka pornstar',
    category: 'alcohol-free'
  },
  // HAPPY HOURS
  {
    name: 'Angostura Cuba Libre',
    price: '21,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  {
    name: 'Angostura Mojito',
    price: '22,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  {
    name: 'Jager + Red Bull Energy Drink',
    price: '22,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  {
    name: 'Aperol Spritz',
    price: '22,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  {
    name: 'Wódka 0,5 + Soft 1l',
    price: '110,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  {
    name: 'Whiskey 0,7 + Soft 1l',
    price: '300,00 zł',
    ingredients: '',
    category: 'happy-hours'
  },
  // CLASSIC COCKTAILS
  {
    name: 'Caipiroska Double Vodka',
    price: '29,00 zł',
    ingredients: 'Wódka x2 / limonka / cukier / kruszony lód',
    category: 'classic'
  },
  {
    name: 'Mojito',
    price: '29,00 zł',
    ingredients: 'Angostura reserva / mięta / limonka / cukier / woda gazowana',
    category: 'classic'
  },
  {
    name: 'Cuba Libre',
    price: '28,00 zł',
    ingredients: 'Angostura reserva / pepsi / limonka',
    category: 'classic'
  },
  {
    name: 'Daiquiri',
    price: '28,00 zł',
    ingredients: 'Angostura reserva / sok z limonki / syrop cukrowy',
    category: 'classic'
  },
  {
    name: 'Cosmopolitan',
    price: '29,00 zł',
    ingredients: 'Wódka / volare triple sec / żurawina / cytryna',
    category: 'classic'
  },
  {
    name: 'New York Sour',
    price: '30,00 zł',
    ingredients: 'Bourbon / sweet & sour / białko / angostura / sandeman porto',
    category: 'classic'
  },
  // BOYS WHO LIVED
  {
    name: 'Flipendo Colada',
    price: '28,00 zł',
    ingredients: 'Angostura reserva / likier kokosowy / ananas / mleczny fat wash / tonic',
    category: 'boys-who-lived',
    description: '"Flipendo colada to magiczny cocktail, który przeniesie cię z jesienno-zimowej aury prosto w serce letnich wspomnień."'
  },
  // NOTHING TO FEAR!
  {
    name: 'Kiwiki',
    price: '',
    ingredients: 'Spirytus / kiwi / jabłko / gruszka / energetyk',
    category: 'nothing-to-fear'
  },
  {
    name: 'Pani Walewska',
    price: '',
    ingredients: 'Spirytus / porzeczka / żurawina / cytryna / kajmak',
    category: 'nothing-to-fear'
  },
  {
    name: 'Strawbull',
    price: '',
    ingredients: 'Spirytus / truskawki / róża / energetyk',
    category: 'nothing-to-fear'
  },
  {
    name: 'Aloesiaki',
    price: '',
    ingredients: 'Spirytus / miód / cytrusy / aloes',
    category: 'nothing-to-fear'
  },
  {
    name: 'Red Diablo',
    price: '',
    ingredients: 'Spirytus / likier truskawkowy / energetyk',
    category: 'nothing-to-fear'
  },
  {
    name: 'Peppersy',
    price: '',
    ingredients: 'Spirytus / wiśnia / wanilia',
    category: 'nothing-to-fear'
  },
  // SHOOTY (SETS)
  {
    name: '6 Szt.',
    price: '39,00 zł',
    ingredients: '',
    category: 'shooty-sets',
    description: '"Tajemnicza kompozycja smaków działa jak zaklęcie… rozbraja smakiem jak expelliarmus."'
  },
  {
    name: '12 Szt.',
    price: '59,00 zł',
    ingredients: '',
    category: 'shooty-sets'
  },
  {
    name: '5 Szt.',
    price: '50,00 zł',
    ingredients: '',
    category: 'shooty-sets'
  },
  // STREFA BEZALKOHOLOWA
  {
    name: 'Napój Dyniowy',
    price: '',
    ingredients: 'puree dyniowe / zimowe przyprawy / pumpkin latte oil / mleko',
    category: 'bezalkoholowa'
  },
  {
    name: 'Holy Joly',
    price: '',
    ingredients: 'mandarynka / żurawina / butterscotch / speculoos',
    category: 'bezalkoholowa'
  },
  {
    name: 'Mandarynkowy Spritz',
    price: '',
    ingredients: 'mandarynka / spritz syrup / 0% prosecco / soda',
    category: 'bezalkoholowa'
  },
  {
    name: 'Sparkling Starlight',
    price: '',
    ingredients: 'granat / 0% prosecco / rozmaryn / lód z granatem',
    category: 'bezalkoholowa'
  }
];

export default function Menu() {
  const [filter, setFilter] = useState('shooty');

  const filteredCocktails = cocktails.filter(c => c.category === filter);

  return (
    <section id="menu" className="py-20 px-4 bg-dark-purple/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-neon-pink to-dark-purple bg-clip-text text-transparent">
            Nasze Koktajle
          </h2>
          <p className="text-xl text-gray-300">Rozkoszuj się naszą starannie dobraną kolekcją wyśmienitych drinków</p>
        </motion.div>

        {/* Filters */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-4 justify-center">
            {[
              { key: 'shooty', label: 'Shooty' },
              { key: 'alcohol-free', label: 'Bezalkoholowe' },
              { key: 'happy-hours', label: 'Happy Hours' },
              { key: 'classic', label: 'Klasyczne' },
              { key: 'boys-who-lived', label: 'Boys Who Lived' },
              { key: 'nothing-to-fear', label: 'Nothing To Fear!' },
              { key: 'shooty-sets', label: 'Shooty (Zestawy)' },
              { key: 'bezalkoholowa', label: 'Strefa Bezalkoholowa' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 text-sm ${
                  filter === key
                    ? 'bg-neon-pink text-black'
                    : 'bg-transparent border-2 border-neon-pink text-neon-pink hover:bg-neon-pink hover:text-black'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Cocktails Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCocktails.map((cocktail, index) => (
            <motion.div
              key={cocktail.name}
              className="bg-deep-black/50 backdrop-blur-sm rounded-lg p-6 border border-dark-purple hover:border-neon-pink transition-all duration-300 hover:shadow-lg hover:shadow-neon-pink/20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-serif font-bold text-neon-pink">{cocktail.name}</h3>
                {cocktail.price && (
                  <span className="text-white font-bold text-lg">{cocktail.price}</span>
                )}
              </div>
              {cocktail.ingredients && (
                <p className="text-gray-300 text-sm mb-4">{cocktail.ingredients}</p>
              )}
              {cocktail.description && (
                <div className="mt-4 p-4 bg-black/50 rounded-lg border-l-4 border-neon-pink">
                  <p className="text-neon-pink italic text-sm">{cocktail.description}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}