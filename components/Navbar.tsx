"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Historia", href: "#historia" },
  { label: "Menú", href: "#menu" },
  { label: "Bebidas", href: "#bebidas" },
  { label: "Galería", href: "#galeria" },
  { label: "Reservas", href: "#reservas" },
  { label: "Ubicación", href: "#ubicacion" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-brand-900/80 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#hero" className="group flex items-center gap-3 text-gold-400">
            <span className="text-2xl font-display uppercase tracking-[0.35em] text-gold-400">
              Gigi&apos;s
            </span>
            <span className="text-xs uppercase tracking-[0.45em] text-cream-200/80">Ristorante</span>
          </a>

          <nav className="hidden items-center gap-8 uppercase tracking-[0.35em] text-sm text-cream-100/80 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-gold-400">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/584249481412"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full border border-gold-500 bg-brand-900/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cream-100 font-display transition hover:border-gold-400 hover:bg-gold-500/10 md:inline-flex"
            >
              <Phone className="h-4 w-4" />
              Reservar
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/10 bg-brand-900/10 text-cream-100 transition hover:border-gold-400 hover:text-gold-400 md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-900/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col px-6 py-6">
              <div className="flex items-center justify-between">
                <a href="#hero" className="text-xl font-display uppercase tracking-[0.35em] text-gold-400">
                  Gigi&apos;s
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Cerrar menú"
                  className="rounded-full border border-cream-100/10 p-3 text-cream-100 transition hover:border-gold-400 hover:text-gold-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-16 space-y-6 text-xl font-semibold uppercase tracking-[0.45em] text-cream-100">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block transition hover:text-gold-400"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <a
                href="https://wa.me/584249481412"
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center justify-center rounded-full border border-gold-500 bg-gold-500/10 px-6 py-3 text-sm uppercase tracking-[0.35em] text-cream-50 transition hover:bg-gold-500 hover:text-brand-900"
              >
                <Phone className="mr-2 h-4 w-4" /> Reservar por WhatsApp
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
