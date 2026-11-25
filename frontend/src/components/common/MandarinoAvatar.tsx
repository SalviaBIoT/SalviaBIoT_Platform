import { useEffect, useState } from "react";

interface MandarinoAvatarProps {
  size?: "xs" | "sm" | "md" | "xl";
  pensando?: boolean;
  flotar?: boolean;
  feliz?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<MandarinoAvatarProps["size"]>, string> = {
  xs: "h-8 w-8",
  sm: "h-12 w-12",
  md: "h-14 w-14",
  xl: "h-40 w-40 sm:h-44 sm:w-44",
};

/**
 * Avatar oficial de Mandarín · Copiloto de Campo.
 * Renderiza Mandarin_Personaje_Base_Alfa.png sin fondo sólido/oscuro,
 * con halo translúcido adaptativo, anillos punteados rotativos y parpadeo SVG orgánico.
 */
export function MandarinoAvatar({
  size = "sm",
  pensando = false,
  feliz = false,
  className = "",
}: MandarinoAvatarProps) {
  const [parpadeando, setParpadeando] = useState(false);

  useEffect(() => {
    if (feliz) {
      return;
    }
    let t1: number | undefined;
    let t2: number | undefined;
    let t3: number | undefined;
    let loopTimer: number | undefined;

    const programarParpadeo = () => {
      const espera = 2800 + Math.random() * 2400;
      loopTimer = window.setTimeout(() => {
        setParpadeando(true);
        const esDoble = Math.random() < 0.25;
        t1 = window.setTimeout(() => {
          setParpadeando(false);
          if (esDoble) {
            t2 = window.setTimeout(() => {
              setParpadeando(true);
              t3 = window.setTimeout(() => {
                setParpadeando(false);
                programarParpadeo();
              }, 130);
            }, 140);
          } else {
            programarParpadeo();
          }
        }, 160);
      }, espera);
    };

    programarParpadeo();
    return () => {
      if (loopTimer) window.clearTimeout(loopTimer);
      if (t1) window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
      if (t3) window.clearTimeout(t3);
    };
  }, [feliz]);

  const dim = SIZE_CLASSES[size];
  const mostrarParpado = feliz || parpadeando;
  const esHero = size === "xl";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${dim} ${className}`}
      aria-hidden="true"
    >
      {/* Halo luminoso transparente (sin disco oscuro detrás, se integra en Light y Dark) */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background: esHero
            ? "radial-gradient(circle, rgba(249,115,22,0.16) 0%, rgba(16,185,129,0.06) 46%, transparent 72%)"
            : "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Anillo exterior punteado */}
      {(esHero || pensando) && (
        <span
          className={`pointer-events-none absolute rounded-full border border-dashed ${
            esHero ? "inset-1" : "inset-0"
          } ${
            pensando
              ? "mandarin-ring-outer-thinking border-[#F97316]/80"
              : "mandarin-ring-outer border-[var(--domain-salvia)]/45"
          }`}
        />
      )}

      {/* Anillo interior punteado */}
      {esHero && (
        <span
          className={`pointer-events-none absolute inset-4 rounded-full border border-dashed ${
            pensando
              ? "mandarin-ring-inner-thinking border-[var(--mandarino-highlight)]/85"
              : "mandarin-ring-inner border-[#F97316]/60"
          }`}
        />
      )}

      {/* Escenario del personaje alfa limpio (relación 347:545 exacta) */}
      <div
        className="relative flex items-center justify-center"
        style={{
          height: esHero ? "78%" : "92%",
          aspectRatio: "347 / 545",
        }}
      >
        <img
          src="/brand/Mandarin_Personaje_Base_Alfa.png"
          alt=""
          className="block h-full w-full select-none object-contain drop-shadow-[0_6px_14px_rgba(249,115,22,0.18)]"
          draggable={false}
        />
        <svg
          viewBox="0 0 347 545"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g opacity={mostrarParpado ? 1 : 0}>
            <ellipse cx="131" cy="435" rx="16.5" ry="14" fill="#C8D1D8" />
            <ellipse cx="216" cy="435" rx="16.5" ry="14" fill="#C8D1D8" />
            <path
              d="M119 436 Q131 426 143 436"
              stroke="#352620"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M204 436 Q216 426 228 436"
              stroke="#352620"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
