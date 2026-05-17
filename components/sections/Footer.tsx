import Image from "next/image";
import { Globe, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-cream-100">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-8 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div className="space-y-4">
            <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-gold-400/40 sm:mx-0">
              <Image
                src="/images/Logo.jpeg"
                alt="Logo de Gigi's Ristorante"
                width={80}
                height={80}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="text-2xl font-display uppercase tracking-[0.18em] text-gold-400">Gigi&apos;s Ristorante</p>
          </div>

          <div className="grid w-full gap-8 sm:grid-cols-3 sm:w-auto">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cream-300">Horarios</p>
              <p>Lun - Jue: 12:00 – 23:00</p>
              <p>Vie - Sab: 12:00 – 01:00</p>
              <p>Dom: 12:00 – 22:00</p>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cream-300">Contacto</p>
              <p className="flex items-center gap-2 text-cream-200">
                <Phone className="h-4 w-4 text-gold-400" /> +58 424 948 1412
              </p>
              <p className="flex items-center gap-2 text-cream-200">
                <MapPin className="h-4 w-4 text-gold-400" /> C.C. Monagas Plaza, Maturín
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.35em] text-cream-300">Redes</p>
              <a
                href="https://instagram.com/gigisristorante"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-cream-200 transition hover:text-gold-400"
              >
                <Globe className="h-4 w-4" /> @gigisristorante
              </a>
              <a
                href="https://wa.me/584249481412"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-cream-200 transition hover:text-gold-400"
              >
                <Phone className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-gold-500/20" />

        <div className="text-center text-sm text-cream-300">
          <p>© 2026 Gigi&apos;s Ristorante. Todos los derechos reservados. Desde 1995.</p>
          <p className="mt-2">Hecho con cuidado en Maturín</p>
        </div>
      </div>
    </footer>
  );
}
