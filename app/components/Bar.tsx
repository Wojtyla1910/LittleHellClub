'use client';

import Image from 'next/image';
import { useState } from 'react';
import { drinkKinds, drinks, type DrinkKind } from '../content';

type Filter = DrinkKind | 'wszystkie';

const filters: { key: Filter; label: string }[] = [
  { key: 'wszystkie', label: 'Wszystkie' },
  ...(Object.keys(drinkKinds) as DrinkKind[]).map((key) => ({ key, label: drinkKinds[key] })),
];

export default function Bar() {
  const [filter, setFilter] = useState<Filter>('wszystkie');
  const visible = drinks.filter((drink) => filter === 'wszystkie' || drink.kind === filter);

  return (
    <section id="bar" className="bg-black py-20 md:py-28">
      <div className="shell">
        <p className="level">Poziom −1</p>
        <h2 className="title">Bar</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
          Sześć koktajli na sześć etapów nocy. To autorska karta ułożona na potrzeby projektu,
          dlatego nie ma na niej cen.
        </p>

        <div role="group" aria-label="Filtruj koktajle" className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          {filters.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className="min-h-11 rounded-full border border-neon-pink px-4 font-semibold transition-colors hover:bg-dark-purple aria-pressed:bg-neon-pink aria-pressed:text-deep-black sm:px-5"
            >
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          Liczba koktajli na liście: {visible.length}
        </p>

        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
          {visible.map((drink) => (
            <li
              key={drink.name}
              className="group grid grid-cols-[2fr_3fr] items-center gap-5 sm:block"
            >
              <div className="relative aspect-4/5 overflow-hidden rounded-lg">
                <Image
                  src={drink.image}
                  alt={drink.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1216px) 340px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 40vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  style={{ objectPosition: drink.position }}
                />
              </div>
              <div className="sm:mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-xl font-bold sm:text-2xl">{drink.name}</h3>
                  <span className="text-neon-soft">{drinkKinds[drink.kind]}</span>
                </div>
                <p className="mt-2">{drink.ingredients}</p>
                <p className="mt-1 text-mist">{drink.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
