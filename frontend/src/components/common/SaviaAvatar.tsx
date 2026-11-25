import { useEffect, useState } from "react";

interface SaviaAvatarProps {
  size?: "xs" | "sm" | "md" | "xl";
  pensando?: boolean;
  feliz?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<SaviaAvatarProps["size"]>, string> = {
  xs: "h-8 w-8",
  sm: "h-12 w-12",
  md: "h-14 w-14",
  xl: "h-40 w-40 sm:h-44 sm:w-44",
};

/**
 * Avatar oficial de Savia · Sabiduría de la Tierra.
 * Renderiza Savia_Personaje_Base_Alfa.png sin fondo oscuro detrás,
 * con halo translúcido adaptativo, anillos punteados rotativos y parpadeo sereno SVG.
 */
export function SaviaAvatar({
  size = "sm",
  pensando = false,
  feliz = false,
  className = "",
}: SaviaAvatarProps) {
  const [parpadeando, setParpadeando] = useState(false);

  useEffect(() => {
    if (feliz) {
      return;
    }
    let t1: number | undefined;
    const interval = window.setInterval(() => {
      setParpadeando(true);
      t1 = window.setTimeout(() => {
        setParpadeando(false);
      }, 220);
    }, 4600);

    return () => {
      window.clearInterval(interval);
      if (t1) window.clearTimeout(t1);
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
            ? "radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(56,189,248,0.06) 46%, transparent 72%)"
            : "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Anillo exterior punteado */}
      {(esHero || pensando) && (
        <span
          className={`pointer-events-none absolute rounded-full border border-dashed ${
            esHero ? "inset-1" : "inset-0"
          } ${
            pensando
              ? "mandarin-ring-outer-thinking border-[#38BDF8]/85"
              : "mandarin-ring-outer border-[#38BDF8]/45"
          }`}
        />
      )}

      {/* Anillo interior punteado */}
      {esHero && (
        <span
          className={`pointer-events-none absolute inset-4 rounded-full border border-dashed ${
            pensando
              ? "mandarin-ring-inner-thinking border-[#FACC15]/85"
              : "mandarin-ring-inner border-[#10B981]/65"
          }`}
        />
      )}

      {/* Escenario del personaje alfa limpio (relación 552:527 exacta) */}
      <div
        className="relative flex items-center justify-center"
        style={{
          height: esHero ? "72%" : "88%",
          aspectRatio: "552 / 527",
        }}
      >
        <img
          src="/brand/Savia_Personaje_Base_Alfa.png"
          alt=""
          className="block h-full w-full select-none object-contain drop-shadow-[0_6px_14px_rgba(16,185,129,0.18)]"
          draggable={false}
        />
        <svg
          viewBox="0 0 552 527"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <g opacity={mostrarParpado ? 1 : 0}>
            <rect x="178" y="263" width="86" height="67" rx="18" fill="#245FC5" />
            <rect x="286" y="263" width="86" height="67" rx="18" fill="#245FC5" />
            <path
              d="M198 302 Q223 282 248 302"
              stroke="#352620"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M198 299 L188 292 M199 305 L190 303"
              stroke="#352620"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M303 302 Q328 282 353 302"
              stroke="#352620"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M353 299 L363 292 M352 305 L361 303"
              stroke="#352620"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
