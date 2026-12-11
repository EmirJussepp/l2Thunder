import Image from "next/image";

// El mismo escudo que usa el launcher (corona, espadas y rayo), en 256 px.
const SRC = "/escudo-l2thunder.png";

export default function Crest({
  className,
  shine = false,
}: {
  className?: string;
  shine?: boolean;
}) {
  return (
    <span
      className={`relative inline-block ${shine ? "crest-shine" : ""} ${className ?? ""}`}
    >
      {/* El escudo se dibuja de 32 a 112 px de lado: sin `sizes`, Next.js pide la imagen como si
          ocupara todo el ancho de la pantalla. */}
      <Image src={SRC} alt="" fill sizes="112px" className="object-contain" priority />
    </span>
  );
}
