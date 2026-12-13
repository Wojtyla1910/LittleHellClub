import type { StaticImageData } from 'next/image';
import slodkiGrzech from './images/drink-slodki-grzech.jpg';
import pierwszyKrag from './images/drink-pierwszy-krag.jpg';
import czerwonaGodzina from './images/drink-czerwona-godzina.jpg';
import czysciec from './images/drink-czysciec.jpg';
import aureola from './images/drink-aureola.jpg';
import ostatniKrag from './images/drink-ostatni-krag.jpg';
import swiatla from './images/swiatla.jpg';
import parkiet from './images/parkiet.jpg';
import tlum from './images/tlum.jpg';
import kule from './images/kule.jpg';
import konsola from './images/konsola.jpg';

/* All venue content below is fictional and written for this concept project. */

export const navLinks = [
  { href: '#klub', label: 'Klub' },
  { href: '#bar', label: 'Bar' },
  { href: '#muzyka', label: 'Muzyka' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#o-projekcie', label: 'O projekcie' },
];

export const levels = [
  { id: 'wejscie', sign: '0', name: 'Wejście' },
  { id: 'bar', sign: '−1', name: 'Bar' },
  { id: 'muzyka', sign: '−2', name: 'Parkiet' },
  { id: 'rezerwacja', sign: '−3', name: 'Loże' },
];

export type DrinkKind = 'lekkie' | 'mocne' | 'zero';

export type Drink = {
  name: string;
  kind: DrinkKind;
  ingredients: string;
  note: string;
  image: StaticImageData;
  alt: string;
  position?: string;
};

export const drinkKinds: Record<DrinkKind, string> = {
  lekkie: 'Lekkie',
  mocne: 'Mocne',
  zero: 'Bez alkoholu',
};

export const drinks: Drink[] = [
  {
    name: 'Słodki Grzech',
    kind: 'lekkie',
    ingredients: 'wódka, truskawka, limonka, cukrowy rant',
    note: 'Zaczyna się niewinnie. Tylko się zaczyna.',
    image: slodkiGrzech,
    alt: 'Różowy koktajl w kieliszku z cukrowym rantem i truskawką',
  },
  {
    name: 'Pierwszy Krąg',
    kind: 'lekkie',
    ingredients: 'gin, malina, cytryna, jedwabista pianka',
    note: 'Dobry na rozgrzewkę, zanim zejdziesz na parkiet.',
    image: pierwszyKrag,
    alt: 'Malinowy koktajl z białą pianką na drewnianym blacie',
  },
  {
    name: 'Czerwona Godzina',
    kind: 'mocne',
    ingredients: 'bourbon, wiśnia, gorzka pomarańcza',
    note: 'Na moment, w którym przestajesz patrzeć na zegarek.',
    image: czerwonaGodzina,
    alt: 'Czerwony koktajl z plasterkiem suszonej pomarańczy',
  },
  {
    name: 'Ostatni Krąg',
    kind: 'mocne',
    ingredients: 'gin, wytrawny wermut, lód tylko w szejkerze',
    note: 'Krótki, zimny i bez taryfy ulgowej.',
    image: ostatniKrag,
    alt: 'Oszroniony kieliszek martini na czarnym tle',
    position: '13% 50%',
  },
  {
    name: 'Czyściec',
    kind: 'zero',
    ingredients: 'malina, mięta, cytryna, kruszony lód, tonik',
    note: 'Między jednym setem a drugim.',
    image: czysciec,
    alt: 'Wysoka szklanka różowego napoju z miętą, cytryną i lodem',
  },
  {
    name: 'Aureola',
    kind: 'zero',
    ingredients: 'grejpfrut, cytryna, syrop malinowy, biała pianka',
    note: 'Zero procent, zero wyrzutów sumienia.',
    image: aureola,
    alt: 'Koktajl z grubą warstwą białej pianki w niskim kieliszku',
  },
];

export const nights = [
  {
    name: 'Czerwone światło',
    sound: 'house, disco',
    text: 'Ciepłe basy i refreny, które wszyscy znają, choć nikt nie pamięta skąd.',
  },
  {
    name: 'Niski sufit',
    sound: 'techno, electro',
    text: 'Dym, jeden stroboskop i długie sety bez przerw na oddech.',
  },
  {
    name: 'Szeptem',
    sound: 'r&b, downtempo',
    text: 'Wolniejsza noc dla tych, którzy przyszli porozmawiać i zostali zatańczyć.',
  },
];

export type Photo = { image: StaticImageData; alt: string; className: string };

export const photos: Photo[] = [
  {
    image: swiatla,
    alt: 'Różowe promienie świateł nad tłumem na parkiecie',
    className: 'row-span-2',
  },
  {
    image: parkiet,
    alt: 'Sylwetki gości na tle różowych i niebieskich neonów',
    className: '',
  },
  {
    image: tlum,
    alt: 'Ludzie pod sceną w różowym i turkusowym świetle',
    className: '',
  },
  {
    image: kule,
    alt: 'Kule dyskotekowe w czerwonym świetle',
    className: 'col-span-2 md:col-start-2 md:row-start-2',
  },
  {
    image: konsola,
    alt: 'Konsola DJ-a w fioletowym świetle reflektora',
    className: 'col-span-2 md:col-span-1 md:col-start-4 md:row-start-1 md:row-span-2',
  },
];

/* Unsplash License. Source page of every file: see README.md */
export const photoCredits = [
  'Aleksandr Popov',
  'Sam Mar',
  'Marcela Laskoski',
  'Valentin Bonjour',
  'Axel Gallay',
  'Fred Moon',
  'Ari Agustian',
  'Caramel',
  'Kike Salazar N',
  'Amin Ramezani',
  'Alexanderafan',
  'Hanxiao Xu',
];
