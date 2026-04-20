import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-deep-black border-t border-dark-purple py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-neon-pink mb-4">Little Hell Club</h3>
            <p className="text-gray-400 text-sm">
              Gdzie luksus spotyka się z rozkoszą w sercu Polski.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Szybkie Linki</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#about" className="hover:text-neon-pink transition-colors">O Nas</Link></li>
              <li><Link href="#menu" className="hover:text-neon-pink transition-colors">Menu</Link></li>
              <li><Link href="#gallery" className="hover:text-neon-pink transition-colors">Galeria</Link></li>
              <li><Link href="#contact" className="hover:text-neon-pink transition-colors">Kontakt</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Kontakt</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>ul. Grzeszna 123</li>
              <li>Warszawa, Polska 00-001</li>
              <li>+48 123 456 789</li>
              <li>info@littlehellclub.pl</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Śledź Nas</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-xl">📘</a>
              <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-xl">📷</a>
              <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors text-xl">🐦</a>
            </div>
          </div>
        </div>
        <div className="border-t border-dark-purple mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Little Hell Club. Wszelkie prawa zastrzeżone. Doświadcz nocy jak nigdy dotąd.</p>
        </div>
      </div>
    </footer>
  );
}