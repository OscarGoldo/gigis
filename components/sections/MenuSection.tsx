"use client";

import { motion } from "framer-motion";

const menuCategories = [
  {
    title: "Mariscos",
    items: [
      { name: "Langostinos al Thermidor", description: "Suaves langostinos en salsa cremosa de coñac y mostaza", price: "Bs. 48.000" },
      { name: "Cazuela de Mariscos", description: "Selección del mar en caldo aromático mediterráneo", price: "Bs. 42.000" },
      { name: "Pulpo a la Gallega", description: "Pulpo tierno con papas, pimentón ahumado y aceite de oliva extra virgen", price: "Bs. 35.000" },
      { name: "Arroz a la Marinera", description: "Arroz cremoso con mariscos del día y azafrán", price: "Bs. 34.000" },
      { name: "Fideuá de Mariscos", description: "Pasta corta tostada con mariscos al estilo valenciano", price: "Bs. 37.000" },
      { name: "Asopado de Mariscos Gigi's", description: "Nuestra receta insignia desde 1995", price: "Bs. 39.000" },
      { name: "Asopado de Mariscos", description: "Tradición casera reinterpretada", price: "Bs. 34.000" },
      { name: "Delicias del Mar", description: "Composición del chef con lo mejor del día", price: "Bs. 45.000" },
      { name: "Parrilla de Mariscos", description: "Selección a la brasa con manteca de hierbas", price: "Bs. 55.000" },
      { name: "Parrilla Mar y Tierra", description: "Para los que no quieren elegir", price: "Bs. 58.000" },
    ],
  },
  {
    title: "Carnes",
    items: [
      { name: "Lomito a la Mostaza", description: "Solomillo en reducción de mostaza Dijon y vino blanco", price: "Bs. 48.000" },
      { name: "Steak Pimienta", description: "Corte premium con salsa de pimienta verde flambeada", price: "Bs. 52.000" },
      { name: "Filet Mignon", description: "El clásico imbatible, cocción al punto deseado", price: "Bs. 60.000" },
      { name: "Milanesa de Pollo Parmesana", description: "Receta tradicional italiana con tomate San Marzano", price: "Bs. 36.000" },
      { name: "Parrilla de Lomito", description: "Para compartir entre dos comensales", price: "Bs. 58.000" },
    ],
  },
  {
    title: "Sopas y Cremas",
    items: [
      { name: "Sopa de Cebolla", description: "Gratinada con queso gruyere, al estilo francés", price: "Bs. 18.000" },
      { name: "Sopa de Mariscos", description: "Caldo concentrado con piezas selectas del mar", price: "Bs. 28.000" },
      { name: "Crema de Auyama", description: "Sedosa, con un toque de nuez moscada", price: "Bs. 16.000" },
    ],
  },
  {
    title: "Ensaladas",
    items: [
      { name: "César Clásica", description: "Romana, parmesano curado, aderezo de la casa", price: "Bs. 24.000" },
      { name: "Ensalada Capresa", description: "Tomate, mozzarella di bufala y albahaca fresca", price: "Bs. 26.000" },
      { name: "Ensalada Gigi's", description: "Nuestra mezcla de hojas tiernas con vinagreta cítrica", price: "Bs. 29.000" },
      { name: "Ensalada Clásica", description: "Mixta tradicional", price: "Bs. 22.000" },
    ],
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="bg-brand-900 text-cream-50">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.55em] text-gold-400">Menú</p>
          <h2 className="font-display text-5xl font-semibold uppercase tracking-[0.16em] text-cream-50 sm:text-6xl">
            Una selección cuidadosamente elaborada
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-cream-200/80 sm:text-lg">
            Cada plato en nuestra carta está concebido para ofrecer una experiencia gastronómica refinada, con sabores profundos y presentaciones que celebran lo mejor del Mediterráneo.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/menus/Menu%201.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-gold-500 bg-gold-500/10 px-6 py-3 text-sm uppercase tracking-[0.35em] text-cream-100 transition hover:border-gold-400 hover:bg-gold-500/20"
            >
              Carta de comida (PDF)
            </a>
            <a
              href="/menus/Menu%20Bebidas%201.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full border border-cream-100/20 bg-white/5 px-6 py-3 text-sm uppercase tracking-[0.35em] text-cream-100 transition hover:border-gold-400 hover:bg-gold-500/10"
            >
              Carta de bebidas (PDF)
            </a>
          </div>
        </motion.div>

        <div className="mt-16 space-y-12">
          {menuCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="rounded-[28px] border border-white/5 bg-brand-800/75 p-8 shadow-soft"
            >
              <h3 className="font-display text-3xl font-semibold uppercase tracking-[0.18em] text-gold-400">
                {category.title}
              </h3>
              <div className="mt-6 space-y-6">
                {category.items.map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex items-start justify-between gap-6">
                      <p className="text-xl font-body text-cream-100">{item.name}</p>
                      <span className="text-sm uppercase tracking-[0.3em] text-gold-300">{item.price}</span>
                    </div>
                    <p className="text-sm italic text-cream-200/70">{item.description}</p>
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
