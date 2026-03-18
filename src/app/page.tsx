import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import Info from "./components/Info";
import ReservationForm from "./components/ReservationForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <Menu />
      <Gallery />
      <Info />
      <ReservationForm />
      <footer className="bg-[#1a0f0a] border-t border-[#C9A96E]/15 py-8 px-6 text-center">
        <p className="font-serif text-[#C9A96E] text-lg mb-1">
          L&apos;Échoppe du Peyrou
        </p>
        <p className="font-sans text-[#F5ECD7]/30 text-xs">
          © 2025 · 4, allée du Peyrou, Montpellier · Tous droits réservés
        </p>
      </footer>
    </main>
  );
}
