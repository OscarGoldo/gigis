"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const storyParagraphs = [
  "Durante tres décadas, Gigi's Ristorante ha sido el lugar donde las familias de Maturín celebran historias y encuentros inolvidables. Nacido en 1995 como un refugio de sabores mediterráneos, el restaurante ha crecido con una propuesta que respeta las raíces italianas y la elegancia venezolana.",
  "Cada receta es una herencia formada por generaciones, con ingredientes seleccionados y una dedicación artesanal que se siente en cada plato. El ambiente combina madera cálida, luz suave y texturas naturales para crear una experiencia que invita a quedarse.",
  "Aquí, la cocina es un acto de amor: desde los entrantes frescos hasta las pastas perfectamente trabajadas, cada servicio está pensado para convertir una noche en un recuerdo imborrable. Gigi's es una casa de sabores auténticos para quienes buscan un restaurante premium y acogedor.",
];

export default function Historia() {
  return (
    <section id="historia" className="bg-cream-50 text-brand-900">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[30px] bg-[radial-gradient(circle_at_top,_rgba(139,90,43,0.16),transparent_40%)] shadow-soft"
        >
          <Image
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=85"
            alt="Interior elegante de un restaurante italiano con mesa puesta"
            width={1200}
            height={900}
            className="h-full min-h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 rounded-full border border-gold-500/30 bg-brand-900/70 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cream-100">
            Foto editorial del restaurante
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-16 bg-gold-500" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.45em] text-brand-700">Tres décadas de tradición</span>
          </div>
          <h2 className="font-display text-5xl font-semibold uppercase tracking-[0.16em] text-brand-900 sm:text-6xl">
            Una historia que se sirve en cada plato
          </h2>
          <div className="mt-8 space-y-6 text-base leading-8 text-brand-700 sm:text-lg">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 h-px w-20 bg-gold-500" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
