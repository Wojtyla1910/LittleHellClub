import { navLinks, photoCredits } from '../content';

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a href="#wejscie" className="neon font-serif text-3xl font-bold">
            Little Hell Club
          </a>
          <nav aria-label="Stopka">
            <ul className="flex flex-wrap gap-x-6">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2.5 hover:text-neon-soft">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8">
          Projekt koncepcyjny przygotowany przez{' '}
          <a href="https://webblystudio.pl/" className="link">
            Webbly
          </a>
          . Nie jest oficjalną stroną lokalu.
        </p>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-mist">
          Zdjęcia z serwisu{' '}
          <a href="https://unsplash.com/license" className="link">
            Unsplash
          </a>
          : {photoCredits.join(', ')}.
        </p>
      </div>
    </footer>
  );
}
