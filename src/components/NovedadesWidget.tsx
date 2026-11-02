import { prisma } from "@/lib/prisma";

const TAG_COLORS: Record<string, string> = {
  Parche: "text-gold border-gold/40",
  Evento: "text-accent border-accent/40",
  Servidor: "text-foreground border-border-soft",
  General: "text-muted border-border-soft",
};

function formatFecha(d: Date) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "America/Argentina/Buenos_Aires",
  }).format(d);
}

export default async function NovedadesWidget() {
  let novedades: { id: number; titulo: string; cuerpo: string; tag: string; publicado: Date }[] = [];
  try {
    novedades = await prisma.novedad.findMany({
      where: { activo: true },
      orderBy: { publicado: "desc" },
      take: 4,
    });
  } catch {
    return null;
  }

  if (novedades.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 border-t border-border-soft">
      <div className="max-w-4xl mx-auto px-6">
        <p className="font-display text-xs font-bold tracking-widest uppercase text-accent-2 mb-3">
          Servidor
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-10">
          Novedades
        </h2>
        <div className="space-y-4">
          {novedades.map((n) => {
            const tagClass = TAG_COLORS[n.tag] ?? TAG_COLORS.General;
            return (
              <article
                key={n.id}
                className="card-surface border border-border-soft p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`font-display text-[11px] font-bold tracking-widest uppercase border px-2 py-0.5 ${tagClass}`}
                  >
                    {n.tag}
                  </span>
                  <time className="text-xs text-muted">{formatFecha(n.publicado)}</time>
                </div>
                <h3 className="font-display text-base font-bold text-foreground mb-2">
                  {n.titulo}
                </h3>
                <p className="text-sm text-muted line-clamp-3 leading-relaxed">
                  {n.cuerpo}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
