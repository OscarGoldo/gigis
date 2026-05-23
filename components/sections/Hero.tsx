"use client";

import { motion } from "framer-motion";
import { BookOpen, CalendarDays, MessageCircle, Utensils, Wine } from "lucide-react";
import Image from "next/image";

const actionButtons = [
  {
    label: "Reservar Mesa",
    href: "https://wa.me/584249481412?text=Hola%2C%20quisiera%20reservar%20una%20mesa%20en%20Gigi%27s",
    icon: CalendarDays,
    external: true,
    primary: true,
  },
  {
    label: "Pedir Comida",
    href: "https://wa.me/584249481412?text=Hola%2C%20quisiera%20hacer%20un%20pedido%20en%20Gigi%27s",
    icon: MessageCircle,
    external: true,
    primary: false,
  },
];

const menuButtons = [
  {
    label: "Menú de Entradas",
    href: "/menus/Menu%20de%20Entradas.pdf",
    icon: Utensils,
  },
  {
    label: "Menú Principal",
    href: "/menus/Menu%20Principal.pdf",
    icon: BookOpen,
  },
  {
    label: "Menú de Bebidas",
    href: "/menus/Menu%20Bebidas%201.pdf",
    icon: Wine,
  },
];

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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,90,43,0.16),transparent_40%),linear-gradient(180deg,rgba(139,90,43,0.15),rgba(26,12,5,0.95))]" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mb-5 text-xs uppercase tracking-[0.55em] text-cream-200/70"
        >
          EST. 1995 · MATURÍN, VENEZUELA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-7xl font-semibold uppercase tracking-[0.28em] text-cream-50 sm:text-8xl lg:text-9xl"
        >
          Gigi&apos;s
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.7 }}
          className="mt-2 text-2xl italic tracking-[0.25em] text-cream-100/75 sm:text-3xl"
        >
          Ristorante
        </motion.p>

        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.38, duration: 0.6 }}
          className="mt-8 block h-px w-16 origin-center bg-gold-500"
        />

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44, duration: 0.7 }}
          className="mt-8 text-base tracking-wider text-cream-200/65 sm:text-lg"
        >
          Desde 1995 creando momentos inolvidables
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mt-12 w-full max-w-xl space-y-3"
        >
          {/* Reservar + Pedir comida */}
          <div className="grid grid-cols-2 gap-3">
            {actionButtons.map((btn) => (
              <a
                key={btn.href}
                href={btn.href}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center gap-2 rounded-full py-4 text-sm font-display uppercase tracking-[0.3em] transition ${
                  btn.primary
                    ? "border border-gold-500 bg-gold-500/15 text-cream-50 hover:bg-gold-500 hover:text-brand-900"
                    : "border border-cream-100/20 bg-cream-100/5 text-cream-100 hover:border-gold-500/60 hover:text-gold-400"
                }`}
              >
                <btn.icon className="h-4 w-4 shrink-0" />
                <span>{btn.label}</span>
              </a>
            ))}
          </div>

          {/* PDF menu buttons */}
          <div className="grid grid-cols-3 gap-3">
            {menuButtons.map((btn) => (
              <a
                key={btn.href}
                href={btn.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-cream-100/15 bg-cream-100/5 px-3 py-5 text-center transition hover:border-gold-500/50 hover:bg-gold-500/10"
              >
                <btn.icon className="h-5 w-5 text-gold-500 transition group-hover:scale-110" />
                <span className="text-xs font-display uppercase leading-tight tracking-[0.25em] text-cream-100 group-hover:text-gold-400">
                  {btn.label}
                </span>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
