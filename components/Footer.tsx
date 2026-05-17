import Image from "next/image";
import { Globe, Phone, Clock, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-900 text-cream-100">
      <div className="mx-auto max-w-7xl space-y-12 px-6 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-10 border-b border-white/10 pb-10 md:flex-row">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-full border border-gold-500/20 bg-brand-900/80">
              <Image src="/images/Logo.jpeg" alt="Logo de Gigi's Ristorante" fill className="object-cover" />
            </div>
            <div>
              <p className="text-3xl font-display uppercase tracking-[0.22em] text-gold-400">Gigi&apos;s</p>
              <p className="text-sm uppercase tracking-[0.45em] text-cream-300/80">Ristorante</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-[0.35em] text-cream-300/80">
            <span>Horario: Lun - Sáb</span>
            <span>Reservas por WhatsApp</span>
            <span>@gigisristorante</span>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-gold-400">Horarios</p>
            <p>Lunes a jueves: 12:00 – 23:00</p>
            <p>Viernes y sábados: 12:00 – 01:00</p>
            <p>Domingos: 12:00 – 22:00</p>
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-gold-400">Contacto</p>
            <a href="https://wa.me/584249481412" className="flex items-center gap-2 text-cream-200 hover:text-gold-400">
              <Phone className="h-4 w-4" /> +58 424 948 1412
            </a>
            <a href="https://instagram.com/gigisristorante" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cream-200 hover:text-gold-400">
              <Globe className="h-4 w-4" /> @gigisristorante
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=C.C.+Monagas+Plaza,+Matur%C3%ADn,+Venezuela" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-cream-200 hover:text-gold-400">
              <MapPin className="h-4 w-4" /> C.C. Monagas Plaza, Maturín
            </a>
          </div>
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] text-gold-400">Redes</p>
            <p className="text-cream-200">Síguenos para las últimas experiencias de temporada y reservas exclusivas.</p>
            <div className="flex items-center gap-4 text-cream-200">
              <a href="https://instagram.com/gigisristorante" target="_blank" rel="noreferrer" className="transition hover:text-gold-400">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-cream-400">
          <p>© 2026 Gigi&apos;s Ristorante. Todos los derechos reservados. Desde 1995.</p>
          <p className="mt-2">Hecho con cuidado en Maturín</p>
        </div>
      </div>
    </footer>
  );
}
