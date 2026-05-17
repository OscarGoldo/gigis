"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export default function Reservas() {
  return (
    <section id="reservas" className="relative overflow-hidden bg-brand-500 text-cream-50">
      <div className="absolute inset-0">
        <Image
          src="/images/Comida.jpeg"
          alt="Mesa de restaurante elegante preparada para reserva"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-brand-900/75" />
      </div>

      <div className="relative mx-auto flex min-h-[580px] max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.24 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-cream-100" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.45em] text-cream-200/90">Reserve su mesa</span>
            <span className="h-px w-16 bg-cream-100" aria-hidden="true" />
          </div>
          <h2 className="font-display text-5xl font-semibold uppercase tracking-[0.18em] text-cream-50 sm:text-6xl">
            Nuestro equipo está listo para recibirle
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-cream-200/85 sm:text-lg">
            Disfrute de una experiencia culinaria íntima y personalizada. Reserve su mesa para una cena inolvidable, eventos privados o celebraciones selectas.
          </p>
          <a
            href="https://wa.me/584249481412?text=Hola%2C%20quisiera%20reservar%20una%20mesa%20en%20Gigi%27s"
            target="_blank"
            rel="noreferrer"
            className="mt-12 inline-flex items-center justify-center gap-3 rounded-full border border-cream-100/20 bg-cream-100/10 px-8 py-4 text-sm uppercase tracking-[0.35em] text-cream-50 transition duration-300 hover:border-cream-100 hover:bg-cream-100/20 hover:text-gold-400"
          >
            <MessageCircle className="h-5 w-5 text-gold-400" />
            Reservar por WhatsApp
          </a>
          <p className="mt-6 text-sm text-cream-200/75">
            También aceptamos eventos privados, cenas corporativas y celebraciones especiales.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
