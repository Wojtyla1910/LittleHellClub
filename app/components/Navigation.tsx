'use client';

import { useRef } from 'react';
import { navLinks } from '../content';

export default function Navigation() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a
          href="#wejscie"
          className="py-2 font-serif text-xl font-bold whitespace-nowrap sm:text-2xl"
        >
          Little Hell <span className="text-neon-pink">Club</span>
        </a>

        <nav aria-label="Główna" className="hidden lg:block">
          <ul className="flex gap-8">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="py-3 transition-colors hover:text-neon-soft">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#rezerwacja"
            className="btn btn-solid hidden min-h-11 px-5 py-1.5 sm:inline-flex"
          >
            Rezerwacja
          </a>
          <button
            type="button"
            aria-haspopup="dialog"
            className="flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold lg:hidden"
            onClick={() => menu.current?.showModal()}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 16"
              className="w-6"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M0 2h24M0 8h24M8 14h16" />
            </svg>
            Menu
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-deep-black text-white backdrop:bg-deep-black"
      >
        <div className="shell flex min-h-full flex-col bg-linear-to-b from-dark-purple to-deep-black pb-8">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="font-serif text-xl font-bold sm:text-2xl">
              Little Hell <span className="text-neon-pink">Club</span>
            </span>
            <button
              type="button"
              className="min-h-11 rounded-full px-3 font-semibold"
              onClick={close}
            >
              Zamknij
            </button>
          </div>
          <nav aria-label="Mobilna" className="my-auto py-6">
            <ul>
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={close}
                    className="block py-2.5 font-serif text-4xl font-bold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#rezerwacja" onClick={close} className="btn btn-solid">
            Zarezerwuj miejsce
          </a>
        </div>
      </dialog>
    </header>
  );
}
