'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { photos } from '../content';

export default function Gallery() {
  const lightbox = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  const open = (next: number) => {
    setIndex(next);
    lightbox.current?.showModal();
  };
  const step = (by: number) =>
    setIndex((current) => ((current ?? 0) + by + photos.length) % photos.length);

  return (
    <section id="galeria" className="py-20 md:py-28">
      <div className="shell">
        <h2 className="title">Nastrój wieczoru</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
          Zdjęcia ilustracyjne, które wyznaczyły kolory i światło całej strony.
        </p>
        <ul className="mt-10 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[17rem]">
          {photos.map(({ image, alt, className }, i) => (
            <li key={image.src} className={className}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Powiększ zdjęcie: ${alt}`}
                onClick={() => open(i)}
                className="group relative block size-full overflow-hidden rounded-lg"
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1216px) 560px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={lightbox}
        aria-label="Powiększone zdjęcie"
        onClose={() => setIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) lightbox.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') step(1);
          if (event.key === 'ArrowLeft') step(-1);
        }}
        className="m-auto max-h-none max-w-none bg-transparent text-white backdrop:bg-black/90"
      >
        {photo && (
          <figure className="flex w-[min(92vw,70rem)] flex-col items-center">
            <Image
              key={photo.image.src}
              src={photo.image}
              alt={photo.alt}
              placeholder="blur"
              sizes="92vw"
              className="h-auto max-h-[72dvh] w-auto max-w-full rounded-lg"
            />
            <figcaption aria-live="polite" className="mt-4 text-center">
              {photo.alt}
            </figcaption>
          </figure>
        )}
        <div className="mt-4 flex justify-center gap-2 p-1">
          <button type="button" className="btn btn-line px-3 text-sm sm:px-6 sm:text-base" onClick={() => step(-1)}>
            Poprzednie
          </button>
          <button type="button" className="btn btn-line px-3 text-sm sm:px-6 sm:text-base" onClick={() => step(1)}>
            Następne
          </button>
          <button
            type="button"
            className="btn btn-solid px-3 text-sm sm:px-6 sm:text-base"
            onClick={() => lightbox.current?.close()}
          >
            Zamknij
          </button>
        </div>
      </dialog>
    </section>
  );
}
