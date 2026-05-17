"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
  {
    src: "/images/Plato de comida.jpeg",
    alt: "Plato de comida italiana elegante con pasta y mariscos",
    note: "Fotografía del plato estrella del chef",
  },
  {
    src: "/images/Comida.jpeg",
    alt: "Mesa servida con elementos de restaurante italiano",
    note: "Ambiente cálido y detalles de mesa premium",
  },
  {
    src: "/images/Langostinos.jpeg",
    alt: "Langostinos gourmet servidos con salsa y detalles dorados",
    note: "Nuestra carta de mariscos con toque gourmet",
  },
  {
    src: "/images/Mariscos.jpeg",
    alt: "Plato de mariscos presentado con estilo elegante",
    note: "Selección fresca del día preparada con estilo",
  },
  {
    src: "/images/Coctel.jpg",
    alt: "Cóctel premium servido en copa elegante",
    note: "Bebidas artesanales que completan la experiencia",
  },
  {
    src: "/images/Gente compartiendo.jpg",
    alt: "Grupo de comensales compartiendo una cena elegante",
    note: "Momentos compartidos en un entorno sofisticado",
  },
  {
    src: "/images/Carne.jpeg",
    alt: "Plato de carne premium con estilo de parrilla elegante",
    note: "Cortes selectos y presentaciones de primera",
  },
  {
    src: "/images/Paella.jpeg",
    alt: "Paella servida con mariscos en un ambiente sofisticado",
    note: "Platos mediterráneos con sabor auténtico",
  },
];

export default function Galeria() {
  return (
    <section id="galeria" className="bg-brand-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="mb-4 text-sm uppercase tracking-[0.55em] text-gold-400">Galería</p>
          <h2 className="font-display text-5xl font-semibold uppercase tracking-[0.16em] text-cream-50 sm:text-6xl">
            Imágenes que hablan por sí mismas
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-cream-200/80 sm:text-lg">
            Una colección visual de platos, mesas y momentos que ilustran la atmósfera refinada de Gigi's Ristorante.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.06 }}
              className="group overflow-hidden rounded-[24px] bg-brand-800 shadow-soft"
            >
              <div className="relative aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="p-4 text-sm text-cream-200/80">
                <p className="font-body italic text-cream-100">{item.alt}</p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.4em] text-cream-300/60">
                  {item.note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
