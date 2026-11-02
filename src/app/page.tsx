// La home tiene NovedadesWidget que lee de la BD; con ISR se regenera en el VPS cada 5 minutos.
export const revalidate = 300;

import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import StagedOpening from "@/components/StagedOpening";
import Features from "@/components/Features";
import PlaySteps from "@/components/PlaySteps";
import NovedadesWidget from "@/components/NovedadesWidget";
import DonateTeaser from "@/components/DonateTeaser";
import SecurityTeaser from "@/components/SecurityTeaser";
import ClassesTeaser from "@/components/ClassesTeaser";

// Cada sección lleva su personaje (CharacterScene, public/personajes) y el de clases, las cinco razas juntas.
// Los lados se alternan: izquierda, derecha, izquierda, derecha, izquierda.
export default function Home() {
  return (
    <>
      <Hero />
      <Vision />
      <StagedOpening />
      <Features />
      <PlaySteps />
      <NovedadesWidget />
      <DonateTeaser />
      <SecurityTeaser />
      <ClassesTeaser />
    </>
  );
}
