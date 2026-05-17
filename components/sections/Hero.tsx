"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const heroItems = {
  badge: "EST. 1995 · MATURÍN, VENEZUELA",
  title: "Gigi's",
  subtitle: "Ristorante",
  tagline: "Desde 1995 creando momentos inolvidables",
};

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85"
          alt="Plato italiano premium servido en un restaurante elegante"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,90,43,0.16),transparent_40%),linear-gradient(180deg,rgba(139,90,43,0.15),rgba(26,12,5,0.92))]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="mb-6 inline-block h-px w-14 bg-gold-500"
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.7 }}
            className="mb-4 text-xs uppercase tracking-[0.55em] text-cream-200/75"
          >
            {heroItems.badge}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.7 }}
            className="font-display text-6xl font-semibold uppercase tracking-[0.25em] text-cream-50 sm:text-7xl lg:text-8xl"
          >
            {heroItems.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.7 }}
            className="mt-2 text-3xl italic tracking-[0.2em] text-cream-100/85 sm:text-4xl"
          >
            {heroItems.subtitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-10 max-w-2xl text-xl leading-relaxed text-cream-200/85 sm:text-2xl"
          >
            {heroItems.tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-12"
          >
            <Button
              href="https://wa.me/584249481412?text=Hola%2C%20quisiera%20reservar%20una%20mesa%20en%20Gigi%27s"
              variant="outline"
              className="border-gold-500 text-cream-50 hover:bg-gold-500/10"
            >
              Reservar una mesa
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#historia"
        whileHover={{ y: -4 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center text-cream-100/80"
        aria-label="Bajar al contenido"
      >
        <ArrowDown className="h-8 w-8" />
        <span className="mt-3 text-xs uppercase tracking-[0.45em]">Scroll</span>
      </motion.a>
    </section>
  );
}
