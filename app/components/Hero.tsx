import Image from 'next/image';
import { preload } from 'react-dom';
import hero from '../images/hero.jpg';
import hero1280 from '../images/hero-1280.avif';
import hero1920 from '../images/hero-1920.avif';
import hero2200 from '../images/hero-2200.avif';
import heroPhone from '../images/hero-phone.avif';
import { levels } from '../content';

// The hero photo is the largest element on the first screen, so it is served as
// ready-made files instead of waiting for the image resizing service.
// Phones get a 5:6 cut-out: they only ever show about a third of the full width.
// It is cut at 52% of the spare width, the same point as object-position below,
// so the framing is identical to the full photo.
const PHONE = '(max-width: 480px)';
const LARGER = 'not all and (max-width: 480px)';
const sizes = '(max-width: 640px) 400px, (max-aspect-ratio: 3/2) 150vh, 100vw';
const srcSet = [hero1280, hero1920, hero2200].map((i) => `${i.src} ${i.width}w`).join(', ');

export default function Hero() {
  const common = { as: 'image', type: 'image/avif', fetchPriority: 'high' } as const;
  preload(heroPhone.src, { ...common, media: PHONE });
  preload(hero1280.src, { ...common, media: LARGER, imageSrcSet: srcSet, imageSizes: sizes });

  return (
    <section
      id="wejscie"
      className="relative -mt-16 flex min-h-[max(36rem,calc(100svh-2.25rem))] flex-col overflow-hidden pt-16"
    >
      <picture>
        <source media={PHONE} type="image/avif" srcSet={heroPhone.src} />
        <source type="image/avif" srcSet={srcSet} sizes={sizes} />
        {/* Fallback for browsers without AVIF */}
        <Image
          src={hero}
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          sizes={sizes}
          quality={60}
          className="drift object-cover object-[52%_50%]"
        />
      </picture>
      <div className="absolute inset-0 bg-linear-to-b from-deep-black/80 via-deep-black/40 to-deep-black" />

      <div className="shell relative flex grow flex-col items-center justify-center py-12 text-center">
        <h1 className="neon neon-on text-[clamp(3.5rem,1.6rem+9vw,8.5rem)] leading-[1.02] font-bold">
          <span className="whitespace-nowrap">Little Hell</span> Club
        </h1>
        <p className="mt-6 max-w-xl text-lg sm:text-2xl">
          Bar, parkiet i loże. Trzy poziomy pod ulicą i neon, który prowadzi w dół.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <a href="#rezerwacja" className="btn btn-solid">
            Zarezerwuj miejsce
          </a>
          <a href="#bar" className="btn btn-line">
            Zobacz kartę
          </a>
        </div>
      </div>

      <ul className="shell relative flex justify-center gap-5 pb-8 sm:gap-14">
        {levels.slice(1).map(({ id, sign, name }) => (
          <li key={id}>
            <a href={`#${id}`} className="flex min-h-11 items-baseline gap-2 hover:text-neon-soft">
              <span className="font-serif text-2xl font-bold text-neon-soft lining-nums sm:text-3xl">
                {sign}
              </span>
              <span className="sm:text-lg">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
