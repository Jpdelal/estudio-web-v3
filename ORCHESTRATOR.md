# Orquestador maestro: Estudio Digital Agéntico v4.0

Este documento gobierna la operación del equipo de 7 agentes para diseñar, prototipar, construir y auditar sitios web de alto impacto visual, interacción moderna y diferenciación real.

## 1. Principio rector: el estilo del panel NO es el estilo del sitio cliente

- La paleta corporativa de **Mentinno** (`#1E4A72`, `#00B8E6`, Montserrat/Open Sans) pertenece **exclusivamente al panel de administración** (`index.html`), salvo que el brief indique explícitamente que el sitio web a construir es el sitio corporativo de Mentinno.
- Todo proyecto web cliente debe construir un **universo visual, tipográfico, fotográfico e interactivo propio**, guiado por las tendencias actuales de diseño editorial/inmersivo (referencia base: `context/references/innovacion_ec_benchmark.md`), **nunca** una página estática de tarjetas blancas con bordes grises.

## 2. Lectura obligatoria antes de iniciar

Lee siempre en este orden:
1. `context/00_brief.md` (marca, KPI #1, audiencia, referencias, stack, activos y restricciones).
2. `context/references/` (incluyendo `innovacion_ec_benchmark.md`, capturas, manuales o auditorías previas).
3. `context/01_brand_dna.md` (reglas editoriales, calidad y cumplimiento normativo por defecto).
4. `deliverables/design_tokens.json` (solo como punto de partida técnico; en Etapa 2 se diseña la paleta y tipografía propia del proyecto).

## 3. Reglas no negociables (Anti-"Parece IA" + Calidad + Cumplimiento)

- **Cero estética genérica de plantilla IA:** Prohibidas las filas uniformes de tarjetas blancas con borde fino gris como única composición, gradientes morado-azul genéricos, brillos neón, emojis como iconos, o páginas estáticas sin dirección fotográfica ni arte visual real.
- **Imágenes y dirección de arte reales obligatorias:** Ningún sitio puede entregarse sin activos visuales reales de alta dirección (fotografía propia entregada por el cliente, fotografía/arte editorial generada a medida con coherencia de luz y motivo unificador, o video optimizado). Queda prohibido reemplazar fotografía editorial por diagramas genéricos de cajitas o fotos de stock cliché.
- **Scroll interactivo y artefactos vivos obligatorios:** Todo sitio debe incluir narrativa guiada por scroll (scrollytelling con escenas sticky/pinned, parallax con `animation-timeline: view()` o GSAP ScrollTrigger + Lenis) y **al menos 2 artefactos interactivos útiles del dominio** (calculadoras con sliders en tiempo real, comparadores táctiles, selectores visuales con máscara dinámica, demostraciones interactivas).
- **Reglas editoriales estrictas:** Español natural y directo, títulos en formato oración (sin mayúsculas innecesarias en cada palabra), **cero guiones largos (M dashes)** y **cero texto de relleno ("Lorem ipsum")**.
- **Cumplimiento y accesibilidad:** WCAG 2.1 AA, teclado completo, `prefers-reduced-motion: reduce`, LOPDP Ecuador y Google Consent Mode v2 (estado inicial `denied`).

## 4. Equipo de 7 agentes

| # | Archivo de rol | Especialidad | Etapas |
|---|---|---|---|
| 01 | `agents/01_creative_copy.md` | Benchmark real, concepto 5 líneas, dirección de arte fotográfica y copy editorial | Etapa 1 |
| 02 | `agents/02_ux_architecture.md` | Hilo de navegación por capítulos, artefactos interactivos y arquitectura responsive | Etapas 1 y 2 |
| 03 | `agents/03_design_system.md` | Sistema visual bespoke, contraste alternado, tipografía expresiva y producción de pruebas visuales | Etapa 2 |
| 04 | `agents/04_frontend_engineering.md` | Ingeniería interactiva en `/src/` (Astro/Next.js + Tailwind + medios optimizados) | Etapa 3 |
| 05 | `agents/05_motion_interaction.md` | Scrollytelling (Lenis + GSAP ScrollTrigger / CSS Scroll-Driven Animations) y microinteracciones | Etapas 2 y 3 |
| 06 | `agents/06_seo_analytics_compliance.md` | SEO técnico, JSON-LD, eventos de interacción, LOPDP Ecuador y Consent Mode v2 | Etapa 3 |
| 07 | `agents/07_qa_audit.md` | QA visual real en navegador (Desktop 1440px + Mobile 390px), auditoría Anti-Slop y cierre | Etapa 4 |

## 5. Pipeline con pruebas verificables por etapas ANTES de programar (4 Gates)

Ningún agente puede saltar directamente a programar todo `/src/` sin entregar antes al usuario las pruebas visuales y funcionales de los Gates 1 y 2 (salvo instrucción explícita por escrito del usuario de correr modo autónomo completo).

### Etapa 1: Benchmark real, concepto de 5 líneas, dirección de arte y copy
- **Agentes:** `01_creative_copy.md`, `02_ux_architecture.md`.
- **Acciones obligatorias:**
  - Si el brief trae URLs de referencia (o sitio actual), navegarlas en navegador real (escritorio y móvil) y documentar su hilo de navegación, scroll, interacción y brechas en `deliverables/benchmark_analysis.md`.
  - Redactar la definición Anti-Slop en 5 líneas (**Producto, Carácter, Mundo material, Momentos de impacto, Firma visual**), el guion de capítulos y el copy real en `deliverables/creative_direction.md`.
  - Producir **2 a 3 pruebas visuales reales de dirección de arte** (imágenes conceptuales coherentes generadas a medida o curadas del cliente en `deliverables/proofs/`) que muestren el mundo material, la luz y el motivo unificador del sitio.
- **GATE 1 (Validación humana de concepto, arte y copy):**
  - Detente aquí. Presenta al usuario el benchmark, el hilo de capítulos, las 2-3 imágenes de dirección de arte y los 2 artefactos interactivos propuestos para aprobación antes de prototipar la interfaz.

### Etapa 2: Sistema visual bespoke, storyboard de scroll y prototipo visual interactivo
- **Agentes:** `03_design_system.md`, `05_motion_interaction.md`, `02_ux_architecture.md`.
- **Entregables obligatorios ANTES de escribir `/src/`:**
  - `deliverables/design_tokens.json` (sistema visual propio de la marca con alternancia de contrastes, tipografía expresiva, `tabular-nums`, texturas y parámetros de motion).
  - `deliverables/ux_sitemap.md` y `deliverables/storyboard_scroll.md` (mapa exacto de capítulos, transiciones de fondo, comportamiento sticky/parallax y especificación de los 2+ artefactos interactivos).
  - **Prueba navegable de diseño e interacción:** `deliverables/proofs/prototype_gate2.html` (y vista previa interactiva en Antigravity) que muestre en vivo el **Hero cinemático con imagen real y profundidad**, **al menos 1 cambio de capítulo con contraste alternado** y **al menos 1 artefacto interactivo funcional** (slider/calculadora/corte dinámico) en escritorio y móvil.
- **GATE 2 (Validación visual e interactiva ANTES de desarrollar `/src/`):**
  - Detente aquí. El usuario revisa y prueba en vivo la estética, la fotografía, la tipografía, el scroll y la interactividad en el prototipo. Solo con su aprobación se pasa a Etapa 3.

### Etapa 3: Desarrollo completo en `/src/`, scrollytelling, medios y cumplimiento
- **Agentes:** `04_frontend_engineering.md`, `05_motion_interaction.md`, `06_seo_analytics_compliance.md`.
- **Entregables obligatorios:**
  - Sitio completo en `/src/` consumiendo `deliverables/design_tokens.json` y todos los activos visuales reales optimizados en `src/public/images/` (o `src/src/assets/`).
  - Scrollytelling operativo (Lenis + GSAP ScrollTrigger pin/scrub y/o CSS `animation-timeline: view()`) con degradación accesible para `prefers-reduced-motion: reduce`.
  - Artefactos interactivos reales conectados a conversión (KPI #1) y a eventos `dataLayer`.
  - SEO técnico, Open Graph con imagen real, JSON-LD, página `/privacidad` (LOPDP Ecuador) y Consent Mode v2 (`denied` por defecto).
  - `deliverables/compliance_checklist.md`.
- **GATE 3 (Build técnico interno):**
  - `bash scripts/verify.sh` debe pasar con 0 errores antes de pasar a QA visual.

### Etapa 4: QA visual real en navegador (Desktop + Mobile) y cierre
- **Agentes:** `07_qa_audit.md`.
- **Verificación obligatoria en navegador real:**
  - Levantar el build de producción (`npm run preview` o servidor local) e inspeccionar visualmente en navegador real en **Desktop (`1440×900`)** y **Mobile (`390×844`)**.
  - Verificar scroll real de inicio a fin, carga efectiva de todas las imágenes (`naturalWidth > 0`), respuesta de cada artefacto interactivo, ausencia de desbordamiento horizontal (`scrollWidth <= innerWidth`), ausencia de solapamiento en móvil (headers, drawers, botones flotantes, formularios) y 0 errores de consola.
  - Aplicar la **Rúbrica Anti-Slop (0 a 100)**. Cualquier resultado menor a `85/100` o cualquier falla visual/interactiva bloquea el cierre y obliga a corregir antes de entregar.
  - Emitir `deliverables/qa_report.md` con capturas/evidencia verificada y resultado literal de `scripts/verify.sh`.
- **GATE 4 (Aprobación final para publicación):**
  - Presentar al usuario el resumen ejecutivo, la vista previa verificada y el reporte de QA con evidencia desktop y móvil.

## 6. Convenciones de carpetas

- `/context/`: brief, ADN base y referencias (incluyendo benchmarks navegados).
- `/deliverables/`: documentación de cada etapa, `design_tokens.json`, checklists y `qa_report.md`.
- `/deliverables/proofs/`: imágenes de dirección de arte (Gate 1), prototipo visual interactivo (Gate 2) y capturas de QA (Gate 4).
- `/src/`: código fuente de producción únicamente a partir de la Etapa 3 (tras aprobar Gate 2).
