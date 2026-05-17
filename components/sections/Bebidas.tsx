"use client";

import { motion } from "framer-motion";

type BebidaItem = {
  label: string;
  description?: string;
  price: string;
};

type BebidaCategory = {
  title: string;
  description: string;
  items: BebidaItem[];
};

const bebidaCategories: BebidaCategory[] = [
  {
    title: "Vinos",
    description: "Una selección italiana y sudamericana que acompaña cada plato con elegancia.",
    items: [
      { label: "Chianti Classico Riserva, Toscana", price: "Bs. 52.000" },
      { label: "Brunello di Montalcino, Toscana", price: "Bs. 68.000" },
      { label: "Barolo DOCG, Piamonte", price: "Bs. 75.000" },
      { label: "Malbec Reserva, Mendoza", price: "Bs. 38.000" },
      { label: "Pinot Grigio delle Venezie", price: "Bs. 34.000" },
      { label: "Vermentino di Sardegna", price: "Bs. 36.000" },
      { label: "Prosecco di Valdobbiadene", price: "Bs. 42.000" },
      { label: "Moët & Chandon Impérial", price: "Bs. 110.000" },
    ],
  },
  {
    title: "Cócteles de la casa",
    description: "Cócteles clásicos con un giro contemporáneo, preparados con precisión y estilo.",
    items: [
      { label: "Negroni Gigi's", description: "Campari, gin, vermouth rosso, toque de naranja flameada", price: "Bs. 36.000" },
      { label: "Aperol Spritz", description: "El clásico aperitivo italiano", price: "Bs. 32.000" },
      { label: "Old Fashioned", description: "Bourbon, bitters, azúcar, naranja", price: "Bs. 38.000" },
      { label: "Espresso Martini", description: "Vodka, café espresso recién extraído, licor de café", price: "Bs. 34.000" },
      { label: "Limoncello Spritz", description: "Burbujas con licor artesanal de limón", price: "Bs. 31.000" },
    ],
  },
  {
    title: "Sin alcohol",
    description: "Alternativas frescas y refinadas para todo el que busca sabor sin alcohol.",
    items: [
      { label: "Limonada artesanal de la casa", price: "Bs. 18.000" },
      { label: "Frutas naturales del día", price: "Bs. 19.000" },
      { label: "Espresso italiano", price: "Bs. 16.000" },
      { label: "Cappuccino", price: "Bs. 16.000" },
      { label: "Té de hierbas selección", price: "Bs. 14.000" },
    ],
  },
];

export default function Bebidas() {
  return (
    <section id="bebidas" className="bg-brand-800 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.55em] text-gold-400">Bebidas</p>
          <h2 className="font-display text-5xl font-semibold uppercase tracking-[0.16em] text-cream-50 sm:text-6xl">
            Carta de bebidas
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-cream-200/80 sm:text-lg">
            Brindamos con vinos selectos, cócteles de autor y opciones sin alcohol para acompañar cada momento con sofisticación.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {bebidaCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="rounded-[28px] border border-white/10 bg-brand-900/80 p-8 shadow-soft"
            >
              <h3 className="font-display text-3xl font-semibold uppercase tracking-[0.18em] text-gold-400">
                {category.title}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-cream-200/80">{category.description}</p>
              <div className="mt-8 space-y-5">
                {category.items.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-start justify-between gap-6">
                      <p className="text-lg font-body text-cream-100">{item.label}</p>
                      <span className="text-sm uppercase tracking-[0.3em] text-gold-300">{item.price}</span>
                    </div>
                    {item.description ? (
                      <p className="text-sm italic text-cream-200/70">{item.description}</p>
                    ) : null}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
