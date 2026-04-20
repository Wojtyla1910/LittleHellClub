# Little Hell Club

Nowoczesna, wysokokonwertująca strona internetowa dla Little Hell Club, ekskluzywnego baru koktajlowego położonego w Polsce. Zbudowana z Next.js, Tailwind CSS i Framer Motion.

## Funkcje

- **Ciemny Motyw Premium**: Paleta kolorów głęboki czarny (#0b0b0f), ciemny fiolet (#2a0a3d) i neonowy róż (#ff2e88)
- **Responsywny Design**: Podejście mobile-first z płynnymi animacjami
- **Interaktywne Komponenty**: Sekcja hero, galeria menu, formularz rezerwacji, suwak opinii
- **Optymalizacja SEO**: Właściwe meta tagi i dane strukturalne
- **Szybkie Ładowanie**: Zoptymalizowane zasoby i wydajność

## Technologie

- **Framework**: Next.js 15 z App Router
- **Stylowanie**: Tailwind CSS
- **Animacje**: Framer Motion
- **Czcionki**: Playfair Display (serif) i Geist (sans-serif)
- **TypeScript**: Pełna kontrola typów

## Pierwsze Kroki

1. Zainstaluj zależności:
```bash
npm install
```

2. Uruchom serwer deweloperski:
```bash
npm run dev
```

3. Otwórz [http://localhost:3000](http://localhost:3000), aby zobaczyć stronę.

## Struktura Projektu

```
app/
├── components/          # Reużywalne komponenty UI
│   ├── Hero.tsx        # Pełnoekranowa sekcja hero
│   ├── Navigation.tsx  # Przyklejany pasek nawigacji
│   ├── About.tsx       # Sekcja O Nas
│   ├── Menu.tsx        # Menu koktajli z filtrami
│   ├── Reservation.tsx # Formularz rezerwacji
│   ├── Gallery.tsx     # Galeria obrazów z lightbox
│   ├── Testimonials.tsx# Suwak opinii klientów
│   ├── Contact.tsx     # Informacje o lokalizacji i kontakcie
│   └── Footer.tsx      # Stopka strony
├── globals.css         # Globalne style i konfiguracja Tailwind
├── layout.tsx          # Główny layout
└── page.tsx            # Strona główna
```

## Dostosowywanie

- **Kolory**: Modyfikuj niestandardowe właściwości CSS w `globals.css`
- **Treść**: Aktualizuj tekst i dane w plikach komponentów
- **Obrazy**: Zastąp placeholdery obrazów w folderze `public/`
- **Czcionki**: Zmień importy czcionek w `layout.tsx`

## Wdrożenie

Wdróż na Vercel, Netlify lub dowolnym hostingu statycznym:

```bash
npm run build
npm run start
```

## Licencja

Ten projekt jest przeznaczony do celów demonstracyjnych.
