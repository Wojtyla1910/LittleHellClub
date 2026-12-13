import Navigation from './components/Navigation';
import LevelRail from './components/LevelRail';
import Hero from './components/Hero';
import Club from './components/Club';
import Bar from './components/Bar';
import Music from './components/Music';
import Gallery from './components/Gallery';
import Booking from './components/Booking';
import AboutProject from './components/AboutProject';
import Footer from './components/Footer';

export default function Home() {
  return (
    <>
      <a
        href="#tresc"
        className="btn btn-solid fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0"
      >
        Przejdź do treści
      </a>
      <p className="bg-dark-purple px-4 py-2 text-center text-sm leading-snug">
        Projekt koncepcyjny Webbly, nie oficjalna strona lokalu.{' '}
        <a href="#o-projekcie" className="link whitespace-nowrap">
          O projekcie
        </a>
      </p>
      <Navigation />
      <LevelRail />
      <main id="tresc">
        <Hero />
        <Club />
        <Bar />
        <Music />
        <Gallery />
        <Booking />
        <AboutProject />
      </main>
      <Footer />
    </>
  );
}
