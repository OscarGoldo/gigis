import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Ubicacion from "@/components/sections/Ubicacion";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-brand-900 text-cream-100">
      <Loader />
      <Navbar />
      <Hero />
      <Ubicacion />
      <Footer />
    </main>
  );
}
