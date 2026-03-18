import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
        alt="Salle du restaurant L'Échoppe du Peyrou"
        fill
        priority
        className="object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#1a0f0a]/70" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-sans mb-4">
          Brasserie française — Montpellier
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl text-[#F5ECD7] leading-tight mb-6">
          L&apos;Échoppe
          <br />
          du Peyrou
        </h1>
        <div className="w-16 h-px bg-[#C9A96E] mx-auto mb-6" />
        <p className="text-[#F5ECD7]/80 text-lg sm:text-xl font-sans mb-10 tracking-wide">
          Cuisine du terroir au cœur de Montpellier
        </p>
        <a
          href="#reservation"
          className="inline-block bg-[#C9A96E] text-[#1a0f0a] font-sans font-semibold tracking-widest uppercase text-sm px-10 py-4 hover:bg-[#F5ECD7] transition-colors duration-300"
        >
          Réserver une table
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#C9A96E]/60">
        <span className="text-xs tracking-widest uppercase font-sans">Découvrir</span>
        <div className="w-px h-10 bg-[#C9A96E]/40" />
      </div>
    </section>
  );
}
