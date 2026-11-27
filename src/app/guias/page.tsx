import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guías",
  description:
    "Guías de contenido de L2Thunder: instancias, jefes, misiones y sistemas explicados paso a paso, con coordenadas y requisitos exactos.",
};

const guides = [
  {
    href: "/guias/los-cuatro-sepulcros",
    level: "Nivel 74+",
    title: "Los Cuatro Sepulcros",
    subtitle: "Cómo derrotar a Shadow of Halisha",
    text: "El pase, la misión del espíritu sin nombre, la ventana de cinco minutos y los cuatro guardianes — todo lo que hace falta para llegar al jefe.",
  },
  {
    href: "/guias/sailren-benom-frintezza",
    level: "Instancias",
    title: "Sailren, Benom y Frintezza",
    subtitle: "Las tres mazmorras privadas del servidor",
    text: "Cómo entrar a cada una, los mecanismos de la pelea y el botín — incluido el modo difícil de Benom y el Triol's Earring, exclusivo de L2Thunder.",
  },
  {
    href: "/guias/los-siete-signos",
    level: "Evento · Nivel 20+",
    title: "Los Siete Signos",
    subtitle: "Amanecer contra Ocaso, una semana por ciclo",
    text: "Cómo elegir bando y sello, juntar piedras, jugar el Festival de la Oscuridad y cobrar Adena Antigua — con las zonas abiertas a todos, propio de L2Thunder.",
  },
  {
    href: "/guias/la-grieta-dimensional",
    level: "Nivel 20+",
    title: "La Grieta Dimensional",
    subtitle: "Cinco salas, un reloj corriendo y un jefe en el fondo",
    text: "Cómo juntar Dimensional Fragments, elegir escalón, sobrevivir al reloj de salas y llegar a Anakazel — con dos jugadores alcanza.",
  },
  {
    href: "/guias/el-festival-de-la-oscuridad",
    level: "Evento · Nivel 20+",
    title: "El Festival de la Oscuridad",
    subtitle: "Dieciocho minutos de oleadas por el otro 50% de los Siete Signos",
    text: "Cómo elegir escalón, sobrevivir a las oleadas y registrar el puntaje para cobrar la bolsa de Adena Antigua — con dos jugadores alcanza.",
  },
  {
    href: "/guias/contrato-de-mercenario",
    level: "Sistema propio · Cualquier nivel",
    title: "Contrato de Mercenario",
    subtitle: "Las habilidades de clan, sin pertenecer a un clan",
    text: "Cómo conseguir ranuras con Destruction Tombstone, contratar, subir y cambiar las veinte pasivas, dónde está cada corredor y qué pasa si entrás a un clan.",
  },
  {
    href: "/guias/rework-de-clases",
    level: "Guía de clases",
    title: "Rework de Clases",
    subtitle: "Qué cambia respecto del Interlude original",
    text: "Las seis reglas que aplican a todos y lo que cambia la forma de jugar de arqueros, dagueros, tanques, magos, invocadores, soporte y enanos.",
  },
  {
    href: "/guias/cambios-de-clase",
    level: "Guía de progreso · Del 1 al 76",
    title: "Cambios de Clase",
    subtitle: "Los tres cambios, los libros de skill y cómo no trabarte",
    text: "El primer cambio a nivel 20 sin quest, los libros que se compran en la iglesia hasta el 40, la quest de Ascalon, el drop de libros de ahí en adelante y el tercer cambio a nivel 76.",
  },
  {
    href: "/guias/la-subclase",
    level: "Guía de sistema · Nivel 75+",
    title: "La Subclase",
    subtitle: "Las dos misiones para poder elegir una segunda clase",
    text: "Fate’s Whisper y Mimir’s Elixir paso a paso: los cuatro raid bosses que vuelven cada 8 a 11 horas, el cuchillo, los 984 cristales y los ingredientes del elixir.",
  },
  {
    href: "/guias/supplier-of-reagents",
    level: "Misión repetible · Nivel 57+",
    title: "Supplier of Reagents",
    subtitle: "El único origen del Pure Silver",
    text: "Cómo conseguir los ingredientes de los siete monstruos, las quince fórmulas de mezcla, las tres temperaturas y el camino exacto hasta el Pure Silver que necesitás para Mimir's Elixir.",
  },
  {
    href: "/guias/partes-de-recipe",
    level: "Guía de sistema · Nivel 68+",
    title: "Partes de Recipe",
    subtitle: "Las recetas al 100% de las armas de grado A",
    text: "Dos misiones repetibles en Wall of Argos, cien piezas por entrega y un canje con Gimli: cómo juntar las Recipe Part y elegir la receta al 100% de tu arma.",
  },
  {
    href: "/guias/isla-primigenia",
    level: "Guía de zona · Nivel 75+",
    title: "Isla Primigenia",
    subtitle: "Las once armas de grado A y sus recetas al 100%",
    text: "El bote desde Rune, las dos misiones repetibles de Dinn y Karakawei, las quince piezas por arma y los materiales que pide fabricarla.",
  },
  {
    href: "/guias/clases",
    level: "Guías de clase · Tercera clase",
    title: "Elegir clase",
    subtitle: "Qué hace cada una, en una línea",
    text: "El panorama de las clases de tercera y, de cada una, el árbol completo de habilidades por nivel, con lo que cambia respecto del Interlude original.",
  },
];

export default function GuiasPage() {
  return (
    <div className="px-6 pb-24 pt-36">
      <div className="mx-auto max-w-4xl">
        <div className="max-w-2xl">
          <p className="brand text-xs font-bold uppercase tracking-widest text-accent-2">Guías</p>
          <h1 className="brand mt-3 text-4xl font-black sm:text-5xl">Guías del servidor</h1>
          <p className="mt-4 text-muted">
            Instancias, jefes, misiones y sistemas explicados paso a paso: qué hace falta, dónde
            queda y qué se rompe si te saltás un requisito.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="card-surface group flex flex-col rounded-none p-6 transition hover:border-accent/50"
            >
              <p className="text-[11px] font-semibold uppercase tracking-widest text-accent-2">
                {g.level}
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground group-hover:text-gold">
                {g.title}
              </h2>
              <p className="mt-1 text-sm font-semibold text-muted">{g.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{g.text}</p>
              {/* mt-auto lo empuja al pie de la tarjeta: las de un mismo renglón miden lo mismo y así
                  "Ver guía" queda a la misma altura aunque el texto de cada una tenga otro largo. */}
              <span className="mt-auto self-start pt-4 text-xs font-semibold uppercase tracking-widest text-gold">
                Ver guía →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
