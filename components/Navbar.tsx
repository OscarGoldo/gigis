"use client";

import Image from "next/image";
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
        <a href="#hero" className="relative block h-10 w-28">
          <Image
            src="/images/Logo gigis sin fondo.png"
            alt="Gigi's Ristorante"
            fill
            className="object-contain object-left"
          />
        </a>
      </div>
    </header>
  );
}
