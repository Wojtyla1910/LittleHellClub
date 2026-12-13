const facts = [
  {
    term: 'Treść',
    text: 'Karta koktajli, cykle muzyczne i układ poziomów są przykładowe. Powstały tylko na potrzeby projektu.',
  },
  {
    term: 'Kontakt',
    text: 'Nie ma tu adresu, godzin otwarcia, cen ani opinii gości, bo musiałyby być zmyślone.',
  },
  {
    term: 'Zdjęcia',
    text: 'Pochodzą z serwisu Unsplash i budują nastrój. Nie pokazują wnętrz opisywanego klubu.',
  },
  {
    term: 'Technologia',
    text: 'Next.js, TypeScript i Tailwind CSS.',
  },
];

export default function AboutProject() {
  return (
    <section id="o-projekcie" className="py-20 md:py-28">
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <h2 className="title">O projekcie</h2>
          <p className="mt-6 text-lg leading-relaxed">
            Projekt koncepcyjny – autorska wizja strony internetowej klubu muzycznego Little Hell
            Club.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-mist">
            Powstał z inicjatywy Webbly, żeby pokazać, jak może wyglądać strona klubu z własnym
            charakterem. Nie jest oficjalną stroną żadnego lokalu i nie powstał na zlecenie.
          </p>
          <a href="https://webblystudio.pl/" className="btn btn-solid mt-8">
            Przejdź do webblystudio.pl
          </a>
        </div>
        <dl className="md:col-span-7">
          {facts.map(({ term, text }) => (
            <div
              key={term}
              className="grid gap-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <dt className="font-serif text-xl font-bold">{term}</dt>
              <dd className="text-lg leading-relaxed text-mist">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
