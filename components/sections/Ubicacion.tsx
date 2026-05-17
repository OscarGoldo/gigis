"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="bg-brand-900 text-cream-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 sm:px-8 lg:grid-cols-[1.35fr_0.9fr] lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative h-[560px] overflow-hidden rounded-[32px] border border-brand-800/40 bg-brand-800/90 shadow-soft sm:h-[620px]"
        >
          <iframe
            title="Mapa de Gigi's Ristorante"
            src="https://maps.google.com/maps?q=C.C.%20Monagas%20Plaza%2C%20Matur%C3%ADn%2C%20Venezuela&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col justify-center gap-8 rounded-[32px] border border-brand-800/40 bg-brand-800/95 p-10 shadow-soft"
        >
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.45em] text-cream-300">Visítenos</p>
            <h2 className="font-display text-4xl font-semibold uppercase tracking-[0.16em] text-cream-50 sm:text-5xl">
              C.C. Monagas Plaza
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-cream-200">
              C.C. Monagas Plaza, Maturín, Estado Monagas, Venezuela
            </p>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=C.C.+Monagas+Plaza,+Matur%C3%ADn,+Venezuela"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-cream-200/20 bg-cream-10 px-5 py-3 text-sm uppercase tracking-[0.35em] text-cream-50 transition hover:border-cream-100 hover:bg-cream-20"
            >
              <MapPin className="h-4 w-4" /> Cómo llegar
            </a>
          </div>

          <div className="space-y-6">
            <div className="space-y-3 rounded-[24px] border border-cream-200/20 bg-brand-900/10 p-6">
              <div className="flex items-center gap-3 text-gold-400">
                <Clock className="h-5 w-5" />
                <p className="text-sm uppercase tracking-[0.35em] text-cream-200">Horarios</p>
              </div>
              <div className="space-y-2 text-cream-100">
                <p>Lunes a jueves: 12:00 – 23:00</p>
                <p>Viernes y sábados: 12:00 – 01:00</p>
                <p>Domingos: 12:00 – 22:00</p>
              </div>
            </div>
            <div className="space-y-3 rounded-[24px] border border-cream-200/20 bg-brand-900/10 p-6">
              <div className="flex items-center gap-3 text-gold-400">
                <Phone className="h-5 w-5" />
                <p className="text-sm uppercase tracking-[0.35em] text-cream-200">Contacto</p>
              </div>
              <div className="space-y-2 text-cream-100">
                <a
                  href="https://wa.me/584249481412"
                  target="_blank"
                  rel="noreferrer"
                  className="block underline decoration-gold-400/40"
                >
                  +58 424 948 1412
                </a>
                <a
                  href="https://instagram.com/gigisristorante"
                  target="_blank"
                  rel="noreferrer"
                  className="block underline decoration-gold-400/40"
                >
                  @gigisristorante
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
