type Dish = {
  name: string;
  description: string;
  price: string;
};

type Category = {
  title: string;
  dishes: Dish[];
};

const categories: Category[] = [
  {
    title: "Entrées",
    dishes: [
      {
        name: "Velouté de châtaigne",
        description: "Crème fraîche, lardons dorés, huile de truffe noire",
        price: "12 €",
      },
      {
        name: "Foie gras maison",
        description: "Mi-cuit au torchon, chutney de figues, brioche toastée",
        price: "18 €",
      },
      {
        name: "Salade de chèvre chaud",
        description:
          "Crottin rôti, miel de lavande, noix de Périgord, mesclun",
        price: "14 €",
      },
    ],
  },
  {
    title: "Plats",
    dishes: [
      {
        name: "Magret de canard rôti",
        description:
          "Sauce au Banyuls, gratin dauphinois, haricots verts fins",
        price: "26 €",
      },
      {
        name: "Carré d'agneau du Languedoc",
        description: "Croûte d'herbes, jus corsé, tian de légumes provençaux",
        price: "29 €",
      },
      {
        name: "Brandade de morue gratinée",
        description: "Pomme de terre écrasée, ail confit, coulis de tomate",
        price: "22 €",
      },
    ],
  },
  {
    title: "Desserts",
    dishes: [
      {
        name: "Crème brûlée à la vanille",
        description: "Vanille de Madagascar, cassonade caramélisée à la flamme",
        price: "9 €",
      },
      {
        name: "Tarte Tatin revisitée",
        description: "Pommes caramélisées, beurre salé, glace à la cannelle",
        price: "11 €",
      },
      {
        name: "Moelleux au chocolat noir",
        description: "Cœur coulant Valrhona, crème anglaise au Grand Marnier",
        price: "10 €",
      },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-[#1a0f0a] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm font-sans mb-3">
            Notre sélection
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F5ECD7] mb-4">
            La Carte
          </h2>
          <div className="w-16 h-px bg-[#C9A96E] mx-auto" />
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="border border-[#C9A96E]/20 p-8 hover:border-[#C9A96E]/50 transition-colors duration-300"
            >
              <h3 className="font-serif text-2xl text-[#C9A96E] mb-6 text-center">
                {cat.title}
              </h3>
              <div className="space-y-6">
                {cat.dishes.map((dish) => (
                  <div key={dish.name} className="border-b border-[#C9A96E]/10 pb-5 last:border-0 last:pb-0">
                    <div className="flex justify-between items-baseline gap-2 mb-1">
                      <span className="font-serif text-[#F5ECD7] text-base leading-snug">
                        {dish.name}
                      </span>
                      <span className="text-[#C9A96E] font-sans text-sm font-semibold whitespace-nowrap">
                        {dish.price}
                      </span>
                    </div>
                    <p className="text-[#F5ECD7]/50 font-sans text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
