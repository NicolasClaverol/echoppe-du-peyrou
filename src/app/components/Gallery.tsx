import Image from "next/image";

const images = [
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
    alt: "Salle du restaurant, ambiance chaleureuse",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    alt: "Assiette gastronomique du chef",
  },
  {
    src: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
    alt: "Entrée de saison",
  },
  {
    src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80",
    alt: "Dessert maison",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    alt: "Sélection de vins du Languedoc",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    alt: "Terrasse du restaurant en soirée",
  },
];

export default function Gallery() {
  return (
    <section id="galerie" className="bg-[#120A06] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-sans mb-3">
            Instants capturés
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5ECD7] mb-4">
            La Galerie
          </h2>
          <div className="w-16 h-px bg-[#C9A96E] mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative aspect-square overflow-hidden group"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#1a0f0a]/0 group-hover:bg-[#1a0f0a]/30 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
