import CharacterScene from "@/components/CharacterScene";
import { INSTALLER_URL, INSTALLER_ZIP_URL } from "@/lib/downloads";

const steps = [
  {
    step: "1",
    title: "Descargá L2 Thunder",
    description:
      "Un solo instalador: abrilo, tocá Instalar y se baja el juego completo, listo para jugar. ¿Ya lo tenés? Abrilo igual: encuentra tu carpeta y la pone al día. Si Windows avisa, tocá Más información y Ejecutar de todas formas.",
  },
  {
    step: "2",
    title: "Creá tu cuenta",
    description:
      "Es autocuenta: poné el usuario y contraseña que quieras en la pantalla de login del launcher y se crea sola. Anotalos bien: si te equivocás al escribir el usuario se crea otra cuenta vacía (sin tus personajes), y con 5 contraseñas mal seguidas se bloquea tu conexión por 15 minutos.",
  },
  {
    step: "3",
    title: "Entrá al server",
    description: "Elegí raza y clase libremente: todas están pensadas para rendir.",
  },
];

export default function PlaySteps() {
  return (
    <CharacterScene id="jugar" personaje="humano" side="right" band>
      <div>
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Cómo empezar</h2>
        <p className="mt-4 text-muted">
          Ya estamos online: seguí estos pasos y entrás a jugar.
        </p>

        <ol className="mt-10">
          {steps.map((s) => (
            <li key={s.step} className="flex gap-5">
              <div className="flex flex-col items-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/40 bg-gold/10 font-display text-xl font-black text-gold">
                  {s.step}
                </span>
                {s.step !== String(steps.length) && (
                  <span aria-hidden="true" className="mt-2 w-px flex-1 bg-gradient-to-b from-gold/40 to-border-soft" />
                )}
              </div>
              <div className="min-w-0 flex-1 pb-9">
                <h3 className="font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.description}</p>

                {s.step === "1" && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={INSTALLER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Descargar L2 Thunder
                    </a>
                    <a
                      href={INSTALLER_ZIP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      Instalador en .zip
                    </a>
                  </div>
                )}

                {s.step === "1" && (
                  <p className="mt-3 text-xs text-muted">
                    ¿Problemas para descargar? Si el navegador o el antivirus no te deja bajar el
                    instalador, descargá el .zip, descomprimilo y ejecutá L2Thunder.exe.
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </CharacterScene>
  );
}
