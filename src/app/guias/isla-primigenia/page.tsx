import type { Metadata } from "next";
import Link from "next/link";
import StatGrid from "@/components/guias/StatGrid";
import GuideStep from "@/components/guias/GuideStep";
import Callout from "@/components/guias/Callout";
import DataTable from "@/components/guias/DataTable";
import CoordChip from "@/components/guias/CoordChip";
import ItemLabel from "@/components/guias/ItemLabel";
import ItemList from "@/components/guias/ItemList";

export const metadata: Metadata = {
  title: "Isla Primigenia — Guía",
  description:
    "Las once armas de grado A que sólo salen de la Isla Primigenia: el bote desde Rune, las dos misiones repetibles de Dinn y Karakawei, las quince piezas por arma y lo que hace falta para fabricarla.",
};

const introStats = [
  { value: "75", label: "Nivel", sub: "las dos misiones" },
  { value: "Bote", label: "Llegada", sub: "desde Rune" },
  { value: "11", label: "Armas", sub: "receta al 100%" },
  { value: "~2,5 h", label: "Por arma", sub: "de farmeo" },
];

const campamento: [string, string, string][] = [
  ["Marquez", "las tres misiones de presentación", "11712, −23616, −3644"],
  ["Dinn", "las recetas", "11952, −24016, −3644"],
  ["Singsing", "arranca la de huesos y vende los tickets", "10304, −25024, −3680"],
];

// Tipo y piezas sacados de los datos del servidor (arma y receta al 100%).
const armas: [string, string, string][] = [
  ["Sirra’s Blade", "espada, una mano", "Sirra’s Blade Edge"],
  ["Sword of Ipos", "espada, dos manos", "Sword of Ipos Blade"],
  ["Barakiel’s Axe", "hacha, una mano", "Barakiel’s Axe Piece"],
  ["Behemoth’s Tuning Fork", "maza, dos manos", "Behemoth’s Tuning Fork Piece"],
  ["Naga Storm", "daga", "Naga Storm Piece"],
  ["Tiphon’s Spear", "lanza", "Tiphon’s Spear Edge"],
  ["Shyeed’s Bow", "arco", "Shyeed’s Bow Shaft"],
  ["Sobekk’s Hurricane", "puños dobles", "Sobekk’s Hurricane Edge"],
  ["Themis’ Tongue", "espada, una mano", "Themis’ Tongue Piece"],
  ["Cabrio’s Hand", "bastón, una mano", "Cabrio’s Hand Head"],
  ["Daimon Crystal", "bastón, dos manos", "Daimon Crystal Fragment"],
];

// Lo que pide la receta al 100% además de la receta y las 15 piezas, agrupado por arma (varias piden lo mismo).
const materiales: [string, string][] = [
  [
    "Sirra’s Blade, Naga Storm, Themis’ Tongue",
    "4 Craftsman Mold · 210 Durable Metal Plate · 420 Mithril Alloy · 420 Synthetic Cokes · 210 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
  [
    "Sword of Ipos",
    "4 Craftsman Mold · 234 Durable Metal Plate · 468 Mithril Alloy · 234 Synthetic Cokes · 234 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
  [
    "Barakiel’s Axe, Sobekk’s Hurricane",
    "2 Warsmith’s Holder · 528 Durable Metal Plate · 264 Mithril Alloy · 264 Synthetic Cokes · 132 High Grade Suede · 132 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
  [
    "Behemoth’s Tuning Fork, Tiphon’s Spear",
    "3 Warsmith’s Holder · 404 Durable Metal Plate · 404 Mithril Alloy · 202 Synthetic Cokes · 101 High Grade Suede · 101 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
  [
    "Shyeed’s Bow",
    "2 Warsmith’s Holder · 266 Durable Metal Plate · 665 Mithril Alloy · 133 High Grade Suede · 133 Compound Braid · 133 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
  [
    "Cabrio’s Hand, Daimon Crystal",
    "2 Warsmith’s Holder · 414 Durable Metal Plate · 207 Oriharukon · 414 Coarse Bone Powder · 207 Compound Braid · 207 Enria · 480 Crystal: A-Grade · 100 Gemstone A",
  ],
];

const faq: [string, string, string][] = [
  ["El NPC no me ofrece la misión", "Las dos piden nivel 75", "Subir a 75"],
  [
    "Mato dinosaurios y no me cae nada",
    "La misión tiene que estar aceptada antes de matar",
    "Aceptarla y volver a matar",
  ],
  ["Tengo 150 Tissue y Dinn no me da nada", "Falta el Dinosaur Egg", "Romper Ancient Egg hasta que caiga"],
  [
    "Junté 300 huesos y Karakawei no está",
    "Está en la aldea Elroki, al norte, no en el campamento",
    "Ir a 6264, −2187",
  ],
  [
    "Mi receta falla al craftear",
    "Es la del 60%, la que cae de los mobs o la de la tienda de Dinn",
    "Conseguir la de la misión, que es al 100%",
  ],
  [
    "No puedo aprender la receta",
    "La del 60% pide Dwarven Craft nivel 8, que es de enano",
    "La de la misión es común de nivel 1: la aprende cualquiera",
  ],
  [
    "Tengo la receta pero no puedo craftear",
    "Faltan las 15 piezas de esa misma arma o algún material de la tabla",
    "Revisar las piezas con Karakawei y la tabla de materiales",
  ],
  [
    "Me dieron piezas de otra arma",
    "La pieza se elige aparte de la receta",
    "Pedir las dos de la misma arma",
  ],
  ["Quedé varado en la isla", "Falta el ticket de vuelta", "Comprarlo a Singsing"],
];

const strong = "font-semibold text-foreground";
const gold = "font-semibold text-gold";
const sub = "font-display text-base font-bold text-foreground";

export default function IslaPrimigeniaPage() {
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
            Guía de zona · Nivel 75+
          </p>
          <h1 className="brand mt-3 text-4xl font-black sm:text-5xl">Isla Primigenia</h1>
          <p className="mt-2 font-display text-lg font-semibold text-muted">
            Las once armas de grado A, sus recetas al 100% y sus piezas
          </p>
          <p className="mt-6 max-w-[38rem] text-muted">
            La isla de los dinosaurios es la única fuente de once armas de grado A que no se
            consiguen en ningún otro lado: Naga Storm, Daimon Crystal, Shyeed’s Bow y ocho más. Dos
            misiones repetibles reparten lo que hace falta: una da la receta, la otra las quince
            piezas.
          </p>
          <p className="mt-3 max-w-[38rem] text-muted">
            La traba no es la dificultad, es que todo pasa por dos NPC que están en extremos
            opuestos de la isla.
          </p>

          <div className="mt-8">
            <StatGrid stats={introStats} />
          </div>
        </div>

        {/* Pasos */}
        <div className="mt-20">
          <GuideStep n="I" title="Llegar: el bote desde Rune">
            <p>No hay portal. La isla se alcanza sólo por barco, y el barco sale del puerto de Rune.</p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Comprale el <strong className={strong}>Boat Ticket: Rune to Primeval Isle</strong> a{" "}
                <strong className={strong}>Volker</strong>, el encargado del muelle, en el puerto de
                Rune.
              </li>
              <li>
                Esperá el barco en el embarcadero — <CoordChip>34513, −38009, −3640</CoordChip>. El
                ticket se cobra al subir.
              </li>
              <li>
                Desembarcás en el muelle de la isla — <CoordChip>10342, −27279, −3610</CoordChip>,
                en el extremo sur.
              </li>
            </ol>

            <div>
              <p className={sub}>El campamento está al lado del muelle</p>
              <p className="mt-2">
                Caminando unos pasos al norte tenés a los tres NPC que importan de este lado:
              </p>
            </div>

            <DataTable
              headers={["NPC", "Para qué", "Coordenadas"]}
              rows={campamento.map(([n, p, c]) => [
                <strong key={n} className={strong}>
                  {n}
                </strong>,
                p,
                <CoordChip key={c}>{c}</CoordChip>,
              ])}
            />

            <Callout title="El ticket de vuelta" variant="info">
              <p>
                Singsing vende los dos tickets, así que no hace falta volver a Rune a comprar el de
                regreso. Compralo al llegar y olvidate.
              </p>
            </Callout>
          </GuideStep>

          <GuideStep n="II" title="Dinn: la receta al 100%">
            <p>
              La misión se llama <strong className={strong}>A Powerful Primeval Creature</strong> y
              la da Dinn. Es repetible: no se cierra al cobrar, se entrega todas las veces que
              quieras.
            </p>

            <div>
              <p className={sub}>Qué hay que juntar</p>
              <ItemList
                items={[
                  { name: "Dinosaur Tissue", label: "Dinosaur Tissue ×150" },
                  { name: "Dinosaur Egg", label: "Dinosaur Egg ×1" },
                ]}
              />
            </div>

            <DataTable
              headers={["Objeto", "De dónde", "Probabilidad"]}
              rows={[
                ["Dinosaur Tissue", "Velociraptor, Ornithomimus, Deinonychus, Pterosaur", "55%"],
                ["Dinosaur Egg", "Ancient Egg", "10%"],
              ]}
            />

            <p>
              El Tissue cae de a tres por cada drop, así que son 1,65 por muerte: las 150 unidades
              salen en unas <strong className={gold}>91 muertes</strong>.
            </p>

            <div>
              <p className={sub}>El huevo es de un solo golpe</p>
              <p className="mt-2">
                El Ancient Egg no es una pelea: tiene 10 de vida y muere de un toque. Pero sólo da
                el Dinosaur Egg el 10% de las veces, o sea que hay que romper unos diez. Hay 21
                puntos de huevo repartidos por la isla y reaparecen cada 200 a 400 segundos, así que
                conviene ir rompiéndolos mientras farmeás el Tissue, no después.
              </p>
            </div>

            <div>
              <p className={sub}>El canje</p>
              <p className="mt-2">
                Con los 150 Tissue y el huevo encima, hablale a Dinn y elegí de una lista cuál de
                las once recetas querés. Recibís:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>La receta que elegiste, al 100% de éxito.</li>
                <li>600.000 de adena.</li>
              </ul>
            </div>
          </GuideStep>

          <GuideStep n="III" title="Karakawei: las quince piezas">
            <p>
              La receta sola no craftea nada: cada arma pide además 15 piezas de su propio tipo. Eso
              lo reparte <strong className={strong}>Karakawei</strong>, el chamán de la aldea
              Elroki, y la misión se llama{" "}
              <strong className={strong}>Rise and Fall of the Elroki Tribe</strong>. Arrancala con
              Singsing en el campamento.
            </p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Matá Pachycephalosaurus y Wild Strider. Sueltan{" "}
                <ItemLabel name="Bones of a Plains Dinosaur" /> de a 1 o 2 por muerte, siempre: las
                300 salen en unas <strong className={gold}>200 muertes</strong>.
              </li>
              <li>
                Llevale los 300 huesos a Karakawei — <CoordChip>6264, −2187, −2960</CoordChip> — y
                elegí de la lista de qué arma querés las piezas.
              </li>
            </ol>

            <Callout title="Karakawei no está en el campamento" variant="warn">
              <p>
                Está en la aldea Elroki, en el extremo norte de la isla: unas 22.800 unidades al
                norte de Singsing. Ir con los 300 huesos y descubrirlo ahí es el error más común. La
                buena noticia es que los Pachycephalosaurus se farmean justo al lado de él, así que
                el circuito de esta misión es corto: se farmea y se entrega en la misma zona.
              </p>
            </Callout>

            <div>
              <p className={sub}>O cobrá en adena</p>
              <p className="mt-2">
                Si no te interesan las piezas, Singsing te compra los huesos a 2.000 cada uno. Los
                mismos 300 huesos pagan 600.000: exactamente lo mismo que la entrega de Dinn.
              </p>
            </div>
          </GuideStep>

          <GuideStep n="IV" title="Fabricar el arma">
            <p>
              Con la receta aprendida, las 15 piezas y los materiales de la tabla de más abajo, el
              arma la fabrica <strong className={strong}>cualquier personaje</strong>: la receta que
              da la misión es de las comunes (Create Common Item, nivel 1), no hace falta ser enano.
              No falla nunca y gasta 210 de MP por intento.
            </p>

            <DataTable
              headers={["Receta", "Éxito", "Quién la fabrica", "Nivel", "MP"]}
              rows={[
                ["la que da la misión", "100%", "cualquier personaje", "1", "210"],
                ["la que cae de los dinosaurios", "60%", "sólo un enano (Dwarven Craft)", "8", "210"],
              ]}
            />

            <Callout title="El canje que no conviene" variant="warn">
              <p>
                Dinn tiene además una tienda que pide lo mismo — 150 Tissue y 1 huevo — y entrega
                la receta al 60%, sin la adena. Misma factura, receta que falla cuatro de cada diez
                veces y encima pide nivel de crafteo 8, de enano. Usá siempre la misión, nunca la
                tienda.
              </p>
            </Callout>

            <div>
              <p className={sub}>Lo que pide el arma, además de la receta y las 15 piezas</p>
              <p className="mt-2">
                La receta al 100% no falla, pero a cambio pide casi el doble de material que la del
                60%. Estas son las cantidades que corren en el servidor:
              </p>
            </div>

            <DataTable
              headers={["Arma", "Materiales"]}
              rows={materiales.map(([a, m]) => [
                <strong key={a} className={strong}>
                  {a}
                </strong>,
                m,
              ])}
            />
          </GuideStep>

          <GuideStep n="V" title="Las once armas">
            <p>
              Cada arma tiene su receta y su pieza propia. La pieza se elige aparte de la receta,
              así que hay que pedir las dos de la misma arma.
            </p>
            <DataTable
              headers={["Arma", "Tipo", "Su pieza"]}
              rows={armas.map(([a, t, p]) => [
                <ItemLabel key={a} name={a} />,
                t,
                <ItemLabel key={p} name={p} />,
              ])}
            />
          </GuideStep>

          <GuideStep n="VI" title="Dónde se farmea cada cosa">
            <p>
              La isla tiene el campamento al sur y las dos zonas de caza al norte, una en cada
              punta. Las dos misiones no se farmean en el mismo lugar.
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className={strong}>Huesos:</strong> es la cómoda. Se farmea al oeste y se
                entrega ahí nomás, con Karakawei al lado.
              </li>
              <li>
                <strong className={strong}>Tissue:</strong> es la larga. Se farmea al este y hay que
                bajar hasta el campamento para cobrarle a Dinn. Conviene juntar varias entregas
                antes de hacer el viaje.
              </li>
            </ul>

            <Callout title="No toques los Tyrannosaurus" variant="warn">
              <p>
                Tienen 193.928 de vida — veinticinco veces el resto de la isla — y no sirven para
                ninguna de las dos misiones. El Pterosaur tampoco conviene: da Tissue, pero con
                64.196 de vida tarda ocho veces más que un Velociraptor por el mismo drop.
              </p>
            </Callout>
          </GuideStep>

          <GuideStep n="VII" title="Las tres misiones de presentación">
            <p>
              Ninguna es obligatoria. Las dos misiones de las armas sólo piden nivel 75 y estar en
              la isla. Pero estas tres se hacen una sola vez, pagan muy bien y conviene hacerlas la
              primera vez que llegás.
            </p>
            <DataTable
              headers={["Misión", "Empieza en", "Qué hay que hacer", "Paga"]}
              rows={[
                [
                  "To The Primeval Isle",
                  "Anton, en Rune — 37008, −49200, −1127",
                  "llevarle un libro a Marquez",
                  "846.900 de adena",
                ],
                [
                  "Meeting the Elroki",
                  "Marquez",
                  "recorrido por Mushika, Asamah, Karakawei y el huevo de Mantarasa",
                  "1.426.360 de adena + 37.500.000 de exp",
                ],
                [
                  "Elrokian Hunter’s Proof",
                  "Marquez",
                  "4 fragmentos de diario y 10 de cada material (garra, hueso y piel)",
                  "5.113.180 de adena + 75.000.000 de exp + Elrokian Trap",
                ],
              ]}
            />

            <div>
              <p className={sub}>Los NPC de la aldea Elroki</p>
              <DataTable
                headers={["NPC", "Coordenadas"]}
                rows={[
                  ["Karakawei", <CoordChip key="k">6264, −2187, −2960</CoordChip>],
                  ["Mushika", <CoordChip key="m">6538, −2529, −2936</CoordChip>],
                  ["Asamah", <CoordChip key="a">6360, −2573, −2936</CoordChip>],
                  ["Kirikachin", <CoordChip key="r">12736, −14448, −3168</CoordChip>],
                ]}
              />
            </div>

            <p>
              En el norte de la isla hay dos teletransportadores que ahorran la caminata entre la
              aldea y la zona de caza: Orahochin en <CoordChip>7344, −5440</CoordChip> y Gariachin
              en <CoordChip>5376, −2720</CoordChip>. Uno lleva al otro.
            </p>
          </GuideStep>

          <GuideStep n="VIII" title="Lo que cuesta un arma" last>
            <DataTable
              headers={["Parte", "Muertes", "Tiempo", "Paga"]}
              rows={[
                ["la receta — Dinn", "91 + 10 huevos", "~1 h", "600.000"],
                ["las 15 piezas — Karakawei", "200", "~1 h 10", "—"],
                ["el arma terminada", "~300", "~2 h 20", "600.000"],
              ]}
            />
            <p className="text-sm text-muted">
              Los tiempos suponen unas 180 muertes por hora, que es un ritmo razonable en solitario
              con equipo de grado A sobre mobs de 7.800 de vida, y cuentan sólo el farmeo de las
              dos misiones, no los materiales de la tabla del paso IV. En party se acelera, pero
              los huesos se reparten entre los miembros: cada muerte le da el drop a uno solo del
              grupo, elegido al azar.
            </p>
          </GuideStep>
        </div>

        {/* FAQ */}
        <section className="mt-4 border-t border-border-soft pt-14">
          <p className="brand text-xs font-bold uppercase tracking-widest text-accent-2">
            ? Por qué no me sale
          </p>
          <div className="mt-4">
            <DataTable
              headers={["Lo que pasa", "Por qué", "Qué hacer"]}
              rows={faq.map(([a, b, c]) => [
                <span key={a} className="italic text-muted">
                  {a}
                </span>,
                b,
                c,
              ])}
            />
          </div>

          <p className="mt-8 text-xs text-muted">
            Todo lo descrito corresponde al comportamiento vigente del servidor. Son propios de
            L2Thunder el canje de piezas de Karakawei — que te deja elegir el arma y entrega 15
            unidades, en vez de sortear una de las once — y los montos de adena de las dos
            misiones. El resto de la isla, los NPC, los drops y las recetas siguen el diseño
            original de la zona.
          </p>
          <p className="mt-3 text-xs text-muted">
            Las misiones y los objetos están en inglés dentro del juego: los nombres de esta guía
            son los que vas a leer en pantalla. Guía al 15 de noviembre de 2026.
          </p>
        </section>
      </div>
    </div>
  );
}
