import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  Sun,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { ApiError } from "../lib/api";

const LINEAS_MODULARES = [
  {
    code: "TRB",
    name: "TerraBit",
    domain: "Suelo",
    icon: "/brand/TRB_TerraBit_Oscuro.svg",
    color: "#AD703B",
  },
  {
    code: "YKU",
    name: "Yaku",
    domain: "Agua",
    icon: "/brand/YKU_Yaku_Oscuro.svg",
    color: "#38BDF8",
  },
  {
    code: "WYR",
    name: "Wayra",
    domain: "Aire",
    icon: "/brand/WYR_Wayra_Oscuro.svg",
    color: "#CBD5E1",
  },
  {
    code: "APU",
    name: "Apu",
    domain: "Montaña",
    icon: "/brand/APU_Apu_Oscuro.svg",
    color: "#10B981",
  },
] as const;

export function LoginPage() {
  const { login, temaEfectivo, alternarTemaRapido } = useApp();

  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [mostrarClave, setMostrarClave] = useState(false);
  const [tocadoUsuario, setTocadoUsuario] = useState(false);
  const [tocadoClave, setTocadoClave] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const errorUsuario =
    tocadoUsuario && !usuario.trim()
      ? "Ingresa tu identificador de usuario."
      : "";
  const errorClave =
    tocadoClave && !clave ? "Ingresa tu contraseña de acceso." : "";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTocadoUsuario(true);
    setTocadoClave(true);
    setErrorBanner(null);

    if (!usuario.trim() || !clave) {
      return;
    }

    setEnviando(true);
    try {
      await login(usuario.trim(), clave);
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorBanner(err.detail);
      } else {
        setErrorBanner(
          "No se pudo conectar con la plataforma SalviaBIoT. Intenta nuevamente."
        );
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] lg:flex-row">
      {/* Columna izquierda: Portada Hero limpia y luminosa sin opacar el ecosistema */}
      <aside className="relative flex min-h-[360px] flex-col justify-between overflow-hidden p-7 sm:p-10 lg:min-h-dvh lg:w-[58%] lg:p-12 xl:p-14">
        <img
          src="/brand/SalviaBIoT_Login_Hero_1024x1024.jpg"
          alt="Estación de telemetría biológica SalviaBIoT en ecosistema vivo andino"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Degradado localizado solo en bordes superior e inferior para dejar respirar la fotografía */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,17,23,0.44) 0%, rgba(11,17,23,0.02) 24%, rgba(11,17,23,0.06) 52%, rgba(11,17,23,0.78) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 18% 82%, rgba(11,17,23,0.52) 0%, rgba(11,17,23,0) 68%)",
          }}
        />

        {/* Barra superior de identidad */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          {/* Medallón circular con Isotipo + cinta lateral naciente con SalviaBIoT */}
          <div className="group inline-flex items-center">
            <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#10B981]/50 bg-[#0B1117]/92 shadow-[0_8px_28px_rgba(11,17,23,0.7),0_0_24px_rgba(16,185,129,0.24)] ring-1 ring-white/15 backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
              <img
                src="/brand/SalviaBIoT_Isotipo_Oscuro.svg"
                alt="Isotipo SalviaBIoT"
                className="h-12 w-12 object-contain drop-shadow-[0_2px_8px_rgba(16,185,129,0.3)]"
              />
            </div>
            <div className="-ml-6 flex items-center rounded-r-full border-y border-r border-white/15 bg-[#0B1117]/76 py-2.5 pl-9 pr-6 shadow-lg backdrop-blur-md">
              <span className="text-xl font-bold tracking-tight text-[#F8FAFC]">
                Salvia<span className="font-extrabold text-[#10B981]">BIoT</span>
              </span>
            </div>
          </div>

          {/* Insignia BIoT · Biological Internet of Things */}
          <div className="hidden items-center gap-3.5 rounded-full border border-[#10B981]/35 bg-[#0B1117]/78 px-4.5 py-2.5 shadow-lg backdrop-blur-md sm:inline-flex">
            <span className="rounded-lg border border-[#10B981]/45 bg-gradient-to-br from-[#059669]/40 to-[#10B981]/20 px-3 py-0.5 font-sans text-sm font-extrabold tracking-tight text-[#10B981] shadow-inner">
              BIoT
            </span>
            <span aria-hidden="true" className="h-4.5 w-px bg-white/15" />
            <span className="text-sm font-medium tracking-wide text-[#F1F5F9]">
              <strong className="font-bold text-[#10B981]">B</strong>iological{" "}
              <strong className="font-bold text-[#10B981]">I</strong>nternet{" "}
              <strong className="font-bold text-[#10B981]">o</strong>f{" "}
              <strong className="font-bold text-[#10B981]">T</strong>hings
            </span>
          </div>
        </div>

        {/* Bloque narrativo inferior (deja libre el centro de la foto hero) */}
        <div className="relative z-10 mt-auto max-w-2xl pt-24 lg:pt-0">
          <div className="stagger-1 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1117]/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8FAFC] shadow-md backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
            </span>
            De Sensores a Decisiones
          </div>

          <h1 className="stagger-2 mt-3 text-3xl font-bold tracking-tight text-[#F8FAFC] drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.08]">
            Inteligencia Ambiental
            <br />
            de Precisión
          </h1>

          <p className="stagger-3 mt-3.5 max-w-xl text-sm leading-relaxed text-[#F8FAFC]/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] sm:text-base">
            Escuchamos el pulso de los ecosistemas vivos y los cultivos
            regenerativos para transformar los datos de la tierra en decisiones
            precisas.
          </p>

          {/* Barra limpia de las 4 líneas modulares Bloque B */}
          <div className="stagger-4 mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {LINEAS_MODULARES.map((linea) => (
              <div
                key={linea.code}
                className="flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#0B1117]/60 px-3 py-2.5 backdrop-blur-md transition-colors hover:border-white/25 hover:bg-[#0B1117]/75"
              >
                <img
                  src={linea.icon}
                  alt={linea.name}
                  className="h-8 w-8 shrink-0 object-contain"
                />
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-bold text-[#F8FAFC]">
                      {linea.name}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[10px]">
                    <span
                      className="font-mono font-bold tracking-wider"
                      style={{ color: linea.color }}
                    >
                      {linea.code}
                    </span>
                    <span className="text-white/40">·</span>
                    <span className="text-[#94A3B8]">{linea.domain}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <footer className="mt-6 text-xs text-[#F8FAFC]/65">
            SalviaBIoT · Reciprocidad Tecnológica &amp; Conservación · Pereira,
            Colombia
          </footer>
        </div>
      </aside>

      {/* Columna derecha: Acceso editorial con presencia de marca */}
      <main
        id="main-content"
        className={`relative flex flex-1 flex-col justify-center border-t border-[var(--border-subtle)] px-6 py-10 sm:px-12 lg:border-l lg:border-t-0 lg:px-14 xl:px-16 ${
          temaEfectivo === "light" ? "bg-[#FFFFFF]" : "bg-[var(--bg-canvas)]"
        }`}
      >
        <div className="absolute right-6 top-6">
          <button
            type="button"
            onClick={alternarTemaRapido}
            aria-label={
              temaEfectivo === "dark"
                ? "Cambiar a tema claro"
                : "Cambiar a tema oscuro"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
          >
            {temaEfectivo === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="mx-auto w-full max-w-[400px]">
          {/* Wordmark Principal Oficial (PNG Alta Resolución con Outfit exacto) */}
          <div className="mb-7">
            <div className="-mx-6 -mt-8 mb-1 overflow-hidden">
              <img
                src={
                  temaEfectivo === "dark"
                    ? "/brand/SalviaBIoT_Wordmark_Principal_Oscuro_Transparente.png"
                    : "/brand/SalviaBIoT_Wordmark_Editorial_Claro_Transparente.png"
                }
                alt="SalviaBIoT — De Sensores a Decisiones"
                className="h-auto w-full scale-[1.08] object-contain"
              />
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Bienvenido a tu ecosistema
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              Inicia sesión para monitorear tus estaciones, analizar el entorno
              y tomar decisiones en tiempo real.
            </p>
          </div>

          {errorBanner && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-[color-mix(in_srgb,var(--status-critical)_35%,transparent)] bg-[var(--status-critical-soft)] px-3.5 py-3 text-sm text-[var(--status-critical)]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <span>{errorBanner}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-usuario"
                className="text-sm font-medium text-[var(--text-primary)]"
              >
                Usuario <span className="text-[#10B981]" aria-hidden="true">*</span>
              </label>
              <input
                id="login-usuario"
                name="usuario"
                type="text"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                required
                enterKeyHint="next"
                value={usuario}
                onChange={(e) => {
                  setUsuario(e.target.value);
                  if (errorBanner) setErrorBanner(null);
                }}
                onBlur={() => setTocadoUsuario(true)}
                aria-invalid={Boolean(errorUsuario)}
                aria-describedby={errorUsuario ? "login-usuario-err" : undefined}
                placeholder="Tu usuario"
                className={`at-input min-h-[46px] w-full rounded-xl border px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 ${
                  temaEfectivo === "light"
                    ? "bg-[#F1F5F9]/85 shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] focus:bg-[#FFFFFF]"
                    : "bg-[var(--bg-surface)]"
                } ${
                  errorUsuario
                    ? "user-invalid-fallback border-[var(--status-critical)]"
                    : temaEfectivo === "light"
                    ? "border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#059669]"
                    : "border-[var(--border-strong)] focus:border-[#10B981]"
                }`}
              />
              {errorUsuario && (
                <p
                  id="login-usuario-err"
                  className="flex items-center gap-1.5 text-xs text-[var(--status-critical)]"
                >
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errorUsuario}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="login-clave"
                className="text-sm font-medium text-[var(--text-primary)]"
              >
                Contraseña{" "}
                <span className="text-[#10B981]" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <input
                  id="login-clave"
                  name="clave"
                  type={mostrarClave ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  enterKeyHint="done"
                  value={clave}
                  onChange={(e) => {
                    setClave(e.target.value);
                    if (errorBanner) setErrorBanner(null);
                  }}
                  onBlur={() => setTocadoClave(true)}
                  aria-invalid={Boolean(errorClave)}
                  aria-describedby={errorClave ? "login-clave-err" : undefined}
                  placeholder="••••••••"
                  className={`at-input min-h-[46px] w-full rounded-xl border py-2.5 pl-4 pr-11 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all focus:outline-none focus:ring-2 focus:ring-[#10B981]/25 ${
                    temaEfectivo === "light"
                      ? "bg-[#F1F5F9]/85 shadow-[inset_0_1px_2px_rgba(15,23,42,0.05)] focus:bg-[#FFFFFF]"
                      : "bg-[var(--bg-surface)]"
                  } ${
                    errorClave
                      ? "user-invalid-fallback border-[var(--status-critical)]"
                      : temaEfectivo === "light"
                      ? "border-[#CBD5E1] hover:border-[#94A3B8] focus:border-[#059669]"
                      : "border-[var(--border-strong)] focus:border-[#10B981]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setMostrarClave((v) => !v)}
                  aria-pressed={mostrarClave}
                  aria-label={
                    mostrarClave
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
                >
                  {mostrarClave ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errorClave && (
                <p
                  id="login-clave-err"
                  className="flex items-center gap-1.5 text-xs text-[var(--status-critical)]"
                >
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errorClave}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#10B981]/40 bg-gradient-to-r from-[#059669] to-[#10B981] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(5,150,105,0.28)] transition-all hover:from-[#047857] hover:to-[#059669] hover:shadow-[0_10px_28px_rgba(16,185,129,0.34)] active:scale-[0.99] disabled:opacity-60"
            >
              {enviando ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Verificando acceso…
                </>
              ) : (
                <>
                  Ingresar a SalviaBIoT
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
            <span>Plataforma de Inteligencia Ambiental</span>
            <span className="font-mono text-[11px] font-medium text-[var(--accent-primary)]">
              De Sensores a Decisiones
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
