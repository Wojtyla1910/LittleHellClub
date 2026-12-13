# Little Hell Club – projekt koncepcyjny

Autorska wizja strony internetowej klubu muzycznego, przygotowana przez [Webbly](https://webblystudio.pl/).

To projekt demonstracyjny. Nie jest oficjalną stroną żadnego lokalu i nie powstał na zlecenie. Karta koktajli, cykle muzyczne i układ poziomów są przykładowe, a formularz rezerwacji niczego nie wysyła ani nie zapisuje. Strona ma ustawione `noindex`.

## Technologie

- Next.js 16 (App Router) i React 19
- TypeScript
- Tailwind CSS 4
- Animacje w czystym CSS, bez dodatkowych bibliotek

## Uruchomienie

```bash
npm install
npm run dev
```

Strona działa pod adresem [http://localhost:3000](http://localhost:3000). Wersja produkcyjna: `npm run build`, potem `npm run start`. Kontrola kodu: `npm run lint`.

## Struktura

```
app/
├── components/          # Sekcje strony
│   ├── Navigation.tsx   # Nagłówek i menu mobilne
│   ├── LevelRail.tsx    # Wskaźnik poziomu (duże ekrany)
│   ├── Hero.tsx         # Poziom 0: wejście
│   ├── Club.tsx         # Opis klubu
│   ├── Bar.tsx          # Poziom −1: karta koktajli z filtrami
│   ├── Music.tsx        # Poziom −2: cykle muzyczne
│   ├── Gallery.tsx      # Galeria z podglądem zdjęć
│   ├── Booking.tsx      # Poziom −3: pokazowy formularz
│   ├── AboutProject.tsx # Informacje o projekcie
│   └── Footer.tsx
├── images/              # Zdjęcia
├── content.ts           # Teksty i dane sekcji
├── globals.css          # Kolory, typografia, animacje
├── layout.tsx           # Fonty i metadane
└── page.tsx
```

## Zdjęcia

Wszystkie zdjęcia pochodzą z Unsplash i są używane na [licencji Unsplash](https://unsplash.com/license).

Pliki `hero-*.avif` to gotowe wersje `hero.jpg` (AVIF, jakość 42). `hero-phone.avif` to wycinek 5:6 na telefony: 1223 × 1467 px od x = 508, zmniejszony do 667 × 800. Po zmianie `hero.jpg` trzeba przygotować je ponownie.

| Plik | Autor | Źródło |
|---|---|---|
| `hero.jpg` | Aleksandr Popov | [9vDdkxSCAD4](https://unsplash.com/photos/9vDdkxSCAD4) |
| `bar.jpg` | Sam Mar | [OQOKSsj8QME](https://unsplash.com/photos/OQOKSsj8QME) |
| `dj.jpg` | Marcela Laskoski | [YrtFlrLo2DQ](https://unsplash.com/photos/YrtFlrLo2DQ) |
| `swiatla.jpg` | Valentin Bonjour | [TIdqm0Cl8UA](https://unsplash.com/photos/TIdqm0Cl8UA) |
| `parkiet.jpg` | Aleksandr Popov | [vCbKwN2IXT4](https://unsplash.com/photos/vCbKwN2IXT4) |
| `kule.jpg` | Aleksandr Popov | [2XKAUkbq218](https://unsplash.com/photos/2XKAUkbq218) |
| `konsola.jpg` | Axel Gallay | [M4slMgYblGs](https://unsplash.com/photos/M4slMgYblGs) |
| `tlum.jpg` | Fred Moon | [hjtaJzcANL4](https://unsplash.com/photos/hjtaJzcANL4) |
| `drink-slodki-grzech.jpg` | Ari Agustian | [m0vjCa_XwqI](https://unsplash.com/photos/m0vjCa_XwqI) |
| `drink-pierwszy-krag.jpg` | Caramel | [21U6ZjdWpLg](https://unsplash.com/photos/21U6ZjdWpLg) |
| `drink-czerwona-godzina.jpg` | Kike Salazar N | [1fY6BUN7ZOo](https://unsplash.com/photos/1fY6BUN7ZOo) |
| `drink-czysciec.jpg` | Amin Ramezani | [97DxxxqGzxY](https://unsplash.com/photos/97DxxxqGzxY) |
| `drink-aureola.jpg` | Alexanderafan | [zId_SxmK9OI](https://unsplash.com/photos/zId_SxmK9OI) |
| `drink-ostatni-krag.jpg` | Hanxiao Xu | [lK1mIl7xeSM](https://unsplash.com/photos/lK1mIl7xeSM) |
