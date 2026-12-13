import Image from 'next/image';
import hero from '../images/hero.jpg';
import { levels } from '../content';

export default function Hero() {
  return (
    <section
      id="wejscie"
      className="relative -mt-16 flex min-h-[max(36rem,calc(100svh-2.25rem))] flex-col overflow-hidden pt-16"
    >
      <Image
        src={hero}
        alt=""
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="(max-width: 640px) 400px, (max-aspect-ratio: 3/2) 150vh, 100vw"
        quality={60}
        className="drift object-cover object-[52%_50%]"
      />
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
