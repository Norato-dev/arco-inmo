import { DemoBanner } from "@/components/DemoBanner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Catalogo } from "@/components/Catalogo";
import { MapaSection } from "@/components/MapaSection";
import { Calculadora } from "@/components/Calculadora";
import { PorQueArco } from "@/components/PorQueArco";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <DemoBanner />
      <Navbar />
      <Hero />
      <Catalogo />
      <MapaSection />
      <Calculadora />
      <PorQueArco />
      <Footer />
    </main>
  );
}