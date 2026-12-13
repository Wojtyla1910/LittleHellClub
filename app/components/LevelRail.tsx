'use client';

import { useEffect, useState } from 'react';
import { levels } from '../content';

/** Desktop-only indicator: the further down the page, the deeper in the club. */
export default function LevelRail() {
  const [active, setActive] = useState(levels[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const { id } of levels) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Poziomy klubu"
      className="fixed top-1/2 left-3 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ol className="flex flex-col gap-1 font-serif lining-nums">
        {levels.map(({ id, sign, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              aria-label={`Poziom ${sign}: ${name}`}
              className="flex size-11 items-center justify-center rounded-full text-lg text-mist transition-colors hover:text-white aria-[current]:bg-neon-pink aria-[current]:font-bold aria-[current]:text-deep-black"
            >
              {sign}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
