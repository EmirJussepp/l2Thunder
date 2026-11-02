// La home tiene NovedadesWidget que lee de la BD; force-dynamic para que siempre
// renderice en el VPS con acceso a la base (Postgres local, sub-ms).
export const dynamic = "force-dynamic";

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
