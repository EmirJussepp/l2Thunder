import type { Metadata } from "next";
import Link from "next/link";
import StatGrid from "@/components/guias/StatGrid";
import GuideStep from "@/components/guias/GuideStep";
import Callout from "@/components/guias/Callout";
import DataTable from "@/components/guias/DataTable";
import ItemLabel from "@/components/guias/ItemLabel";

export const metadata: Metadata = {
  title: "Supplier of Reagents — Guía",
  description:
    "Cómo hacer la misión Q373 Supplier of Reagents: los siete monstruos con sus chances de drop, las quince fórmulas de mezcla organizadas por tier, el sistema de temperaturas y el camino exacto al Pure Silver.",
};

const introStats = [
  { value: "57+", label: "Nivel", sub: "para empezar" },
  { value: "7", label: "Monstruos", sub: "con drop de quest" },
  { value: "15", label: "Fórmulas", sub: "de mezcla" },
  { value: "100%", label: "Temperatura baja", sub: "siempre sale" },
];

// Calculados del código fuente:
// Formato de dos ítems: {item1, item2, split/1000, total/1000}
// Si random < total → dropea; si además random < split → item1, sino item2
const dropRows: [string, string, string, string][] = [
  ["Platinum Tribe Shaman", "Torre de la Insolencia", "Reagent Pouch 2", "68%"],
  ["Platinum Tribe Shaman", "Torre de la Insolencia", "Quicksilver", "32%"],
  ["Platinum Guardian Shaman", "Torre de la Insolencia", "Reagent Box", "48.6%"],
  ["Hallate's Maid", "Torre de la Insolencia", "Reagent Pouch 1", "73%"],
  ["Hallate's Maid", "Torre de la Insolencia", "Volcanic Ash", "19.8%"],
  ["Hallate's Guardian", "Torre de la Insolencia", "Demon's Blood", "80.2%"],
  ["Hallate's Guardian", "Torre de la Insolencia", "Moonstone Shard", "11.4%"],
  ["Crendion", "Torre de la Insolencia", "Rotten Bone", "61.8%"],
  ["Crendion", "Torre de la Insolencia", "Quicksilver", "38.2%"],
  ["Lava Wyrm", "Blazing Swamp", "Wyrm's Blood", "55.6%"],
  ["Lava Wyrm", "Blazing Swamp", "Lava Stone", "26.9%"],
  ["Hames Orc Shaman", "Blazing Swamp", "Reagent Pouch 3", "51.7%"],
];

const tier1Rows: [string, string, string][] = [
  ["Wyrm's Blood × 10", "Blood Root × 1", "Dracoplasm"],
  ["Lava Stone × 10", "Volcanic Ash × 1", "Magma Dust"],
  ["Moonstone Shard × 10", "Volcanic Ash × 1", "Moon Dust"],
  ["Rotten Bone × 10", "Blood Root × 1", "Necroplasm"],
  ["Demon's Blood × 10", "Blood Root × 1", "Demonplasm"],
  ["Infernium Ore × 10", "Volcanic Ash × 1", "Inferno Dust"],
];

const tier2Rows: [string, string, string][] = [
  ["Dracoplasm × 10", "Quicksilver × 1", "Draconic Essence"],
  ["Magma Dust × 10", "Sulfur × 1", "Fire Essence"],
  ["Moon Dust × 10", "Quicksilver × 1", "Lunargent"],
  ["Necroplasm × 10", "Quicksilver × 1", "Midnight Oil"],
  ["Demonplasm × 10", "Sulfur × 1", "Demonic Essence"],
  ["Inferno Dust × 10", "Sulfur × 1", "Abyss Oil"],
];

const tier3Rows: [string, string, string][] = [
  ["Fire Essence × 1", "Demonic Essence × 1", "Hellfire Oil"],
  ["Lunargent × 1", "Midnight Oil × 1", "Nightmare Oil"],
  ["Lunargent × 1", "Quicksilver × 1", "Pure Silver ★"],
];

const tempRows: [string, string, string, string][] = [
  ["Baja", "100%", "× 1", "1.0 por intento"],
  ["Media", "70%", "× 2", "1.4 por intento"],
  ["Alta", "40%", "× 3", "1.2 por intento"],
];

const gold = "font-semibold text-gold";
const strong = "font-semibold text-foreground";

export default function SupplierOfReagentsPage() {
  return (
    <div className="px-6 pb-24 pt-36">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/guias"
          className="-my-3 inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-widest text-muted transition hover:text-gold"
        >
          ← Guías
        </Link>

        {/* Intro */}
        <div className="mt-6">
          <p className="brand text-xs font-bold uppercase tracking-widest text-accent-2">
            Misión repetible · Nivel 57+
          </p>
          <h1 className="brand mt-3 text-4xl font-black sm:text-5xl">Supplier of Reagents</h1>
          <p className="mt-2 font-display text-lg font-semibold text-muted">
            La única forma de conseguir Pure Silver — y los materiales más raros de la alquimia
          </p>
          <p className="mt-6 max-w-[38rem] text-muted">
            La Q373 es una misión repetible de alquimia: matás monstruos de nivel medio-alto para
            juntar ingredientes, los combinás en la Alchemist&apos;s Mixing Urn y obtenés materiales
            que de otro modo no existen en el servidor. Su producto más buscado es el{" "}
            <strong className={gold}>Pure Silver</strong>, el ingrediente de Mimir&apos;s Elixir que
            necesitás para habilitar la subclase.
          </p>

          <div className="mt-8">
            <StatGrid stats={introStats} />
          </div>
        </div>

        {/* Pasos */}
        <div className="mt-20">
          <GuideStep n="I" title="Para qué sirve">
            <p>
              La misión produce tres categorías de materiales, todos obtenibles únicamente a través de
              ella:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className={gold}>Pure Silver</strong> — el ingrediente que no cae de ningún
                monstruo del juego. Lo pide Ladd en la Torre de Marfil para fabricar el Mimir&apos;s
                Elixir (Q235), que es un requisito de la subclase.
              </li>
              <li>
                <strong className={strong}>Hellfire Oil y Nightmare Oil</strong> — materiales de craft
                de grado A y S que no se consiguen de otra forma.
              </li>
              <li>
                <strong className={strong}>Draconic Essence, Abyss Oil y los demás intermedios</strong>{" "}
                — para recetas de craft avanzadas.
              </li>
            </ul>

            <Callout title="Si estás planificando la subclase" variant="info">
              <p>
                Empezá esta misión antes de hacer Fate&apos;s Whisper. El Pure Silver es el ingrediente
                que más tiempo lleva conseguir y lo vas a necesitar sí o sí. Conviene tenerlo listo
                cuando llegués al paso de Mimir&apos;s Elixir.
              </p>
            </Callout>
          </GuideStep>

          <GuideStep n="II" title="Cómo empezar">
            <p>
              Hablá con <strong className={strong}>Wesley</strong>, el NPC que da inicio a la misión.
              El requisito es tener nivel 57 o más. Te entrega dos ítems que tenés que conservar
              durante toda la misión:
            </p>
            <ul className="mt-1 flex list-none flex-col gap-3 pl-0 text-sm">
              <li>
                <ItemLabel name="Mixing Stone" note="— necesario para mezclar en la urna." />
              </li>
              <li>
                <ItemLabel name="Mixing Manual" note="— el manual de fórmulas." />
              </li>
            </ul>
            <p>
              Con eso en el inventario ya podés matar monstruos y usar la{" "}
              <strong className={strong}>Alchemist&apos;s Mixing Urn</strong> (NPC 31149) para mezclar.
              La misión no tiene pasos obligatorios entre medio: podés ir directo a farmear.
            </p>
          </GuideStep>

          <GuideStep n="III" title="Los monstruos y sus drops">
            <p>
              Siete monstruos participan de la misión. Cada uno tiene su zona y sus propias chanchas
              de drop — acá están los números exactos del servidor:
            </p>

            <DataTable
              headers={["Monstruo", "Zona", "Drop", "Chance"]}
              rows={dropRows.map(([mob, zona, item, chance]) => [mob, zona, item, chance])}
            />

            <Callout title="Propio de L2Thunder · +10% en todas las chances" variant="custom">
              <p>
                Las chances de la tabla ya incluyen el ajuste del servidor. En el diseño original eran
                un 10% más bajas en cada entrada: por ejemplo, el Hallate Guardian tenía 72.9% para
                Demon&apos;s Blood y 10.4% para Moonstone Shard. Acá son 80.2% y 11.4%.
              </p>
            </Callout>

            <p>
              Los <strong className={strong}>Reagent Pouches</strong> (1, 2 y 3) y el{" "}
              <strong className={strong}>Reagent Box</strong> son bolsas con conjuntos de ingredientes
              y catalizadores — se entregan directamente a la urna para desempacarlos. Los drop de
              ingredientes sueltos (Moonstone Shard, Demon&apos;s Blood, etc.) van al inventario y ya
              están listos para mezclar.
            </p>
          </GuideStep>

          <GuideStep n="IV" title="Las fórmulas de mezcla">
            <p>
              La urna tiene quince fórmulas organizadas en tres tiers. Siempre se elige un ingrediente
              y después el catalizador que lo acompaña; si no tenés suficiente cantidad, la operación
              no arranca.
            </p>

            <div>
              <p className="font-display text-base font-bold text-foreground">
                Tier 1 — ingrediente base → plasma o polvo
              </p>
              <p className="mb-3 mt-1 text-sm text-muted">
                Consume 10 unidades del ingrediente y 1 catalizador por mezcla.
              </p>
              <DataTable
                headers={["Ingrediente", "Catalizador", "Resultado"]}
                rows={tier1Rows.map(([i, c, r]) => [i, c, r])}
              />
            </div>

            <div>
              <p className="font-display text-base font-bold text-foreground">
                Tier 2 — plasma o polvo → esencia o aceite
              </p>
              <p className="mb-3 mt-1 text-sm text-muted">
                Consume 10 unidades del plasma/polvo y 1 catalizador por mezcla.
              </p>
              <DataTable
                headers={["Ingrediente", "Catalizador", "Resultado"]}
                rows={tier2Rows.map(([i, c, r]) => [i, c, r])}
              />
            </div>

            <div>
              <p className="font-display text-base font-bold text-foreground">
                Tier 3 — productos finales
              </p>
              <p className="mb-3 mt-1 text-sm text-muted">
                Consume 1 unidad de cada ítem. El Pure Silver es el único camino a la subclase.
              </p>
              <DataTable
                headers={["Ingrediente", "Catalizador", "Resultado"]}
                rows={tier3Rows.map(([i, c, r]) => [i, c, r])}
              />
            </div>
          </GuideStep>

          <GuideStep n="V" title="Las temperaturas">
            <p>
              Al mezclar elegís una de tres temperaturas. La temperatura no cambia qué sale, sino{" "}
              <strong className={strong}>cuánto sale y con qué probabilidad</strong>:
            </p>

            <DataTable
              headers={["Temperatura", "Chance de éxito", "Cantidad si sale", "Esperanza por intento"]}
              rows={tempRows.map(([t, c, q, e]) => [t, c, q, e])}
            />

            <Callout title="Propio de L2Thunder · temperaturas corregidas" variant="custom">
              <p>
                En el diseño original las temperaturas Media y Alta prácticamente no servían: 45% y
                15% de éxito hacían que la esperanza matemática fuera peor que elegir Baja siempre.
                En L2Thunder están corregidas a 70% y 40%.
              </p>
              <p>
                Con esas chances, <strong className={strong}>Media es la temperatura óptima</strong>:
                da en promedio 1.4 productos por intento contra 1.0 de Baja. Alta también mejora la
                media (1.2) pero con más varianza — conviene usarla sólo si tenés ingredientes de
                sobra.
              </p>
            </Callout>

            <Callout title="Si falla, perdés los materiales" variant="warn">
              <p>
                Cuando la mezcla no sale (temperatura Media o Alta), los ingredientes y el catalizador
                se consumen igual — no volvés a tenerlos. Calculá antes de elegir la temperatura
                cuánto margen tenés para arriesgar.
              </p>
            </Callout>
          </GuideStep>

          <GuideStep n="VI" title="El camino al Pure Silver" last>
            <p>
              El <strong className={gold}>Pure Silver</strong> requiere tres pasos de mezcla. Esta es
              la cadena completa de materiales que necesitás:
            </p>

            <div className="card-surface mt-4 space-y-3 rounded-none p-5 text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-muted">Paso 1 —</span>
                <strong className={strong}>100× Moonstone Shard</strong>
                <span className="text-muted">+</span>
                <strong className={strong}>10× Volcanic Ash</strong>
                <span className={gold}>→ 10× Moon Dust</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-muted">Paso 2 —</span>
                <strong className={strong}>10× Moon Dust</strong>
                <span className="text-muted">+</span>
                <strong className={strong}>1× Quicksilver</strong>
                <span className={gold}>→ 1× Lunargent</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-muted">Paso 3 —</span>
                <strong className={strong}>1× Lunargent</strong>
                <span className="text-muted">+</span>
                <strong className={strong}>1× Quicksilver</strong>
                <span className={gold}>→ 1× Pure Silver</span>
              </div>
            </div>

            <p>
              La mayor parte del grind está en juntar los{" "}
              <strong className={strong}>Moonstone Shards</strong>: caen del Hallate&apos;s Guardian al
              11.4%, así que necesitás en promedio unos 877 kills para tener los 100 que necesitás
              para un solo Pure Silver. El{" "}
              <strong className={strong}>Volcanic Ash</strong> cae del Hallate&apos;s Maid (19.8%), y el
              <strong className={strong}> Quicksilver</strong> del Platinum Tribe Shaman (32%) o de
              Crendion (38.2%).
            </p>

            <Callout title="Usá temperatura Media para los pasos 1 y 2" variant="info">
              <p>
                Con 70% de éxito y × 2 de resultado, Media da 1.4 Moon Dust o Lunargent por intento.
                Conviene usarla en los pasos que consumen ingredientes abundantes — no en el paso 3,
                donde ya tenés el Lunargent justo.
              </p>
            </Callout>
          </GuideStep>
        </div>

        {/* Footer */}
        <section className="mt-4 border-t border-border-soft pt-14">
          <p className="text-xs text-muted">
            Todo lo descrito corresponde al comportamiento vigente del servidor. Los cambios propios
            de L2Thunder son dos: las chances de drop de los siete monstruos tienen un +10% respecto
            del diseño original, y las temperaturas Media y Alta se ajustaron a 70% y 40% para que
            sean opciones válidas (en el original eran 45% y 15%). El sistema de fórmulas, la urna y
            la cadena de materiales son los del Interlude original.
          </p>
          <p className="mt-3 text-xs text-muted">
            Los nombres de ítems, NPC y monstruos son los que aparecen en inglés dentro del juego.
          </p>
        </section>
      </div>
    </div>
  );
}
