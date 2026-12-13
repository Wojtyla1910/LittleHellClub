import Image from 'next/image';
import dj from '../images/dj.jpg';
import { nights } from '../content';

export default function Music() {
  return (
    <section id="muzyka" className="relative overflow-hidden py-20 md:py-28">
      <Image
        src={dj}
        alt=""
        fill
        placeholder="blur"
        sizes="(max-width: 640px) 640px, (max-aspect-ratio: 3/2) 150vh, 100vw"
        quality={60}
        className="object-cover object-[40%_50%]"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black via-deep-black/65 to-deep-black" />
      <div className="shell relative">
        <p className="level">Poziom −2</p>
        <h2 className="title">Parkiet</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Trzy przykładowe cykle, trzy temperatury. Przy każdym od razu wiadomo, co zagra.
        </p>
        <ul className="mt-12 border-t border-neon-pink/60">
          {nights.map(({ name, sound, text }) => (
            <li
              key={name}
              className="rise grid gap-2 border-b border-neon-pink/60 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <h3 className="text-3xl font-bold md:col-span-4 md:text-4xl">{name}</h3>
              <p className="text-neon-soft md:col-span-3">{sound}</p>
              <p className="max-w-xl text-lg md:col-span-5">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
