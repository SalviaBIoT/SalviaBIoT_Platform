# Reporte Maestro — Transición Visual Oficial e Integración Frontend (`SalviaBIoT_Platform`)

**Fecha de cierre:** 2026-11-24  
**Sistema Visual aplicado:** `brand-tokens.json` v1.2.0 (`Obsidiana Bio-Tech` / `Editorial Clean`)  
**Estado de compilación:** `tsc -b && vite build` exitoso (0 errores, 0 colores heredados residuales)

---

## 1. Estandarización del Repositorio y Ecosistema (`SalviaBIoT_Platform`)
- **Carpeta principal:** `C:\Users\danie\Developer\SalviaBIoT_Platform`
- **Junctions sincronizados:**
  - `C:\Users\danie\Documents\1. SalviaBIoT\02_PRODUCTO_SOFTWARE_SAVIA_Y_MANDARIN\SalviaBIoT_Platform`
  - `C:\Users\danie\Documents\0. SalviaBIoT_Dev_Hub\SalviaBIoT - Software Central (Savia & Mandarin)`
- **Workspaces actualizados:** `SalviaBIoT_Platform.code-workspace`, `SalviaBIoT_Empresa.code-workspace` y `Ecosistema_Estaciones.code-workspace`.
- **Metadatos de paquetes:** `frontend/package.json` (`salviabiot-platform-frontend`) y `pyproject.toml` (`salviabiot-platform`).
- **Título nativo y pestañas:** `SalviaBIoT Platform` en `aquaterra/desktop.py` y `frontend/src/context/AppContext.tsx`.

---

## 2. Ícono de Escritorio Squircle Obsidian & Accesos Directos
- **Generación de `salviabiot.ico`:** Generado con `Pillow` a partir de `SalviaBIoT_Isotipo_Principal_Oscuro_Transparente_1024.png` en formato **squircle** (cuadrado con esquinas redondeadas armónicamente al ~22%) multi-resolución (`16px` a `256px`), con fondo radial **Obsidian suavemente aclarado** (`#1C2836 → #111922`), aro sutil esmeralda (`rgba(16,185,129,0.51)`) e isotipo ampliado al 76% del lienzo.
- **Rutas actualizadas:** `aquaterra/ui/assets/salviabiot.ico`, `aquaterra/ui/assets/aquaterra.ico` y accesos directos de Windows (`Desktop\SalviaBIoT.lnk`, `Desktop\SalviaBIoT (Web).lnk`, `Start Menu\Programs\SalviaBIoT.lnk`).

---

## 3. Activos de Marca, Tipografía y Tokens Duales (`Light` / `Dark`)
- **Activos copiados:** Favicons (`favicon.ico`, `favicon.svg` `Iso 4.2-3`, PNGs `16/32/48/64/192/512`, `apple-touch-icon.png`, `site.webmanifest`, `og-image.png`) en `frontend/public/`, y 28 activos oficiales (Wordmarks SVG/PNG, Isotipos, Login Hero, Mandarín, Savia y 8 SVGs hexagonales Bloque B) en `frontend/public/brand/`.
- **Tipografía Offline-First:** Instalado `@fontsource/outfit` (`400–800`) junto a `@fontsource/jetbrains-mono` en `frontend/src/index.css`.
- **Modo Oscuro (`Obsidiana Bio-Tech`):** `#0B1117` / `#111922`, Salvia `#10B981`, TerraBit `#AD703B`, Yaku `#0284C7`/`#38BDF8`, Wayra `#94A3B8`/`#CBD5E1`, INTI `#FACC15`, Mandarín `#F97316`, y `#00FF88` reservado exclusivamente para el LED en vivo.
- **Modo Claro (`Editorial Clean`):** Lienzo `#EDF1F5`, tarjetas `#FFFFFF`, bordes `rgba(15,23,42,0.16–0.28)` y textos `#0F172A` / `#334155` para contraste nítido en todas las vistas, inputs, badges y gráficas ECharts.

---

## 4. Vistas y Componentes Actualizados
- **`LoginPage.tsx`:** Fotografía hero limpia sin velo oscuro, medallón circular con isotipo + cinta `SalviaBIoT`, insignia `BIoT · Biological Internet of Things` en `Outfit`, píldora *Cristal Esmeralda* (`DE SENSORES A DECISIONES`), titular `"Inteligencia Ambiental / de Precisión"`, barra de las 4 líneas modulares (`TRB`, `YKU`, `WYR`, `APU Montaña`) y Wordmark Principal en alta resolución.
- **`AppShell.tsx`:** Cabecera y Topbar alineadas a `72px`, botón flotante de colapso, Wordmark compacto expandido, isotipo centrado en modo contraído con divisores y *tooltips*, badges de color semántico por módulo, LED en vivo pulsante y transiciones `.page-enter`.
- **Mandarín (`MandarinoAvatar.tsx` + `CopilotPage.tsx` + `components/copilot/*`):** Personaje alfa limpio sin disco oscuro detrás, anillos punteados rotativos, parpadeo SVG orgánico y 89 clases heredadas migradas a tokens Light/Dark.
- **Savia (`Savia_Animada_Widget.html` + `SaviaAvatar.tsx`):** Eliminado el disco oscuro de fondo en la animación oficial y creado `SaviaAvatar.tsx` listo para integrarse tras la fase de backend.
- **Botones primarios y Dashboard/Telemetría:** 100% de botones primarios unificados con `.btn-brand-primary` y degradado esmeralda (`#059669 → #10B981`) con texto blanco; KPI Cards de `DashboardPage.tsx` con franja/badge de dominio y `TelemetryPage.tsx` con paletas Light/Dark oficiales.

---

## 5. Pendientes Planificados para la Fase de Backend
1. Renombrar internamente el paquete Python `aquaterra/` → `salviabiot/` (y sus ~100 imports/tests) y actualizar el `.venv` si se requiere.
2. Definir en backend los modelos/tipos de estación Bloque B (`TRB`, `YKU`, `WYR`, `APU`) y el módulo de **Savia (`Sabiduría de la Tierra`)** para conectarlos al frontend.
