import Image from 'next/image';
import bar from '../images/bar.jpg';

export default function Club() {
  return (
    <section id="klub" className="py-20 md:py-28">
      <div className="shell grid items-center gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <h2 className="title">Im niżej, tym goręcej</h2>
          <p className="mt-6 text-lg leading-relaxed text-mist">
            W Little Hell Club wieczór ma kierunek: w dół. Zaczynasz przy barze, lądujesz na
            parkiecie, a nad ranem znajdujesz lożę, z której nikt nie ma ochoty wstawać.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-mist">
            Różowy neon pokazuje drogę po schodach. Bas usłyszysz, zanim zobaczysz parkiet.
          </p>
        </div>
        <div className="rise md:col-span-7">
          <Image
            src={bar}
            alt="Bar w różowym świetle z neonem „Dance again” nad butelkami"
            placeholder="blur"
            sizes="(min-width: 1216px) 650px, (min-width: 768px) 55vw, 100vw"
            className="rounded-lg shadow-[0_0_6rem_rgb(255_46_136/0.22)]"
          />
        </div>
      </div>
    </section>
  );
}
