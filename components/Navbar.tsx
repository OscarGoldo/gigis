"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-brand-900/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center px-5 py-4 sm:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <span className="text-2xl font-display uppercase tracking-[0.35em] text-gold-400">
            Gigi&apos;s
          </span>
          <span className="text-xs uppercase tracking-[0.45em] text-cream-200/80">Ristorante</span>
        </a>
      </div>
    </header>
  );
}
