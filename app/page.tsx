import Bebidas from "@/components/sections/Bebidas";
import Footer from "@/components/Footer";
import Galeria from "@/components/sections/Galeria";
import Hero from "@/components/sections/Hero";
import Historia from "@/components/sections/Historia";
import MenuSection from "@/components/sections/MenuSection";
import Reservas from "@/components/sections/Reservas";
import Ubicacion from "@/components/sections/Ubicacion";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-brand-900 text-cream-100">
      <Loader />
      <Navbar />
      <Hero />
      <Historia />
      <MenuSection />
      <Bebidas />
      <Galeria />
      <Reservas />
      <Ubicacion />
      <Footer />
    </main>
  );
}
