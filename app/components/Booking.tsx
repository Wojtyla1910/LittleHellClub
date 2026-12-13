'use client';

import { useEffect, useRef, useState } from 'react';

const places = ['Loża', 'Stolik przy barze', 'Miejsce przy parkiecie'];

const people = (count: number) =>
  `${count} ${count === 1 ? 'osoba' : count < 5 ? 'osoby' : 'osób'}`;

type Summary = { name: string; date: string; time: string; guests: string; place: string };

/** Concept project: the form is a demo. Nothing is sent or stored. */
export default function Booking() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const dateInput = useRef<HTMLInputElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // The page is prerendered, so "today" has to come from the visitor's browser.
    if (dateInput.current) dateInput.current.min = new Date().toLocaleDateString('sv-SE');
    if (summary) result.current?.focus();
  }, [summary]);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    setSummary({
      name: value('name'),
      date: new Date(`${value('date')}T12:00`).toLocaleDateString('pl-PL', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
      time: value('time'),
      guests: people(Number(value('guests'))),
      place: value('place'),
    });
  };

  return (
    <section
      id="rezerwacja"
      className="bg-linear-to-b from-deep-black via-dark-purple to-deep-black py-20 md:py-28"
    >
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-5">
          <p className="level">Poziom −3</p>
          <h2 className="title">Loże</h2>
          <p className="mt-4 text-lg leading-relaxed text-mist">
            Najniżej jest najciszej. Wybierz wieczór, liczbę osób i miejsce, a reszta nocy ułoży się
            sama.
          </p>
          <p className="mt-6 border-t border-neon-pink/60 pt-6">
            Formularz działa pokazowo: niczego nie wysyła ani nie zapisuje.
          </p>
        </div>

        <div className="rounded-lg bg-deep-black/80 p-5 sm:p-8 md:col-span-7">
          {summary ? (
            <div>
              <h3 ref={result} tabIndex={-1} className="text-3xl font-bold outline-none">
                Tak wyglądałoby potwierdzenie
              </h3>
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-lg">
                <dt className="text-mist">Imię</dt>
                <dd className="min-w-0 break-words">{summary.name}</dd>
                <dt className="text-mist">Kiedy</dt>
                <dd>
                  {summary.date}, {summary.time}
                </dd>
                <dt className="text-mist">Ile osób</dt>
                <dd>{summary.guests}</dd>
                <dt className="text-mist">Miejsce</dt>
                <dd>{summary.place}</dd>
              </dl>
              <p className="mt-6">
                To projekt koncepcyjny, więc rezerwacja nie powstała, a dane nie opuściły Twojej
                przeglądarki.
              </p>
              <button type="button" className="btn btn-line mt-6" onClick={() => setSummary(null)}>
                Wypełnij jeszcze raz
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-2 block">Imię</span>
                <input
                  name="name"
                  type="text"
                  required
                  maxLength={40}
                  autoComplete="off"
                  pattern=".*\S.*"
                  title="Wpisz imię"
                  className="field"
                />
              </label>
              <label>
                <span className="mb-2 block">Data</span>
                <input ref={dateInput} name="date" type="date" required className="field" />
              </label>
              <label>
                <span className="mb-2 block">Godzina</span>
                <input name="time" type="time" required className="field" />
              </label>
              <label>
                <span className="mb-2 block">Liczba osób</span>
                <select name="guests" defaultValue="2" className="field">
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((count) => (
                    <option key={count} value={count}>
                      {people(count)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span className="mb-2 block">Miejsce</span>
                <select name="place" className="field">
                  {places.map((place) => (
                    <option key={place}>{place}</option>
                  ))}
                </select>
              </label>
              <button type="submit" className="btn btn-solid sm:col-span-2">
                Pokaż potwierdzenie
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
