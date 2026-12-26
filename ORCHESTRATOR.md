# Orquestador maestro: Estudio Digital Agéntico v5.0 (Versión final)

Este documento gobierna la operación del equipo de 7 agentes para diseñar, prototipar, construir, administrar con o sin CMS y auditar sitios web de alto impacto visual, interacción moderna y diferenciación real. Funciona de forma portable en **Antigravity**, **Claude / Claude Duet** y **ChatGPT / ChatGPT dots**.

## 1. Principio rector: el estilo del panel NO es el estilo del sitio cliente

- La paleta corporativa de **Mentinno** (`#1E4A72`, `#00B8E6`, Montserrat/Open Sans) pertenece **exclusivamente al panel de administración** (`index.html`), salvo que el brief indique explícitamente que el sitio web a construir es el sitio corporativo de Mentinno.
- Todo proyecto web cliente debe construir un **universo visual, tipográfico, fotográfico e interactivo propio**, derivado del logotipo real del cliente (cuando existe) y de una auditoría de competidores locales e internacionales, **nunca** una página estática de tarjetas blancas genéricas.

## 2. Modos de operación (Orquestador completo o Agentes independientes)

El sistema permite dos formas de trabajo definidas desde `index.html` o en el prompt inicial:
1. **Orquestador completo (7 agentes + 4 Gates visuales):** flujo integral desde benchmark hasta publicación y paquete final listo para hosting.
2. **Agentes independientes (modular):** el usuario puede invocar solo uno o varios archivos dentro de `agents/` (por ejemplo, solo `01_creative_copy.md` para reescribir textos, solo `03_design_system.md` para armar un kit de marca desde un logotipo, o solo `07_qa_audit.md` para auditar un sitio existente).

## 3. Configuración de CMS y canales de conversión

El brief (`context/00_brief.md`) define de forma explícita:
- **Modo CMS:**
  - `Sin CMS`: sitio 100% estático sin panel editorial.
  - `Con CMS visual`: integra **Astro Content Collections**, editor en el propio sitio en `/admin/` (`Sveltia CMS` con `config.yml`) y configuración `.pages.yml` en la raíz para edición visual en 1 clic desde **Pages CMS** (`app.pagescms.org`).
  - `Con CMS + migración de blog previo`: escanea la web actual (ej. WordPress REST API / XML), limpia shortcodes (Divi/Elementor), migra **todos** los artículos a Markdown, descarga/optimiza portadas locales y genera mapa automático de redirecciones `301`.
- **Canales de contacto:**
  - **Correo directo en SiteGround / hosting PHP:** incluye `/api/contact.php` (con honeypot antispam, validación UTF-8 y `Reply-To` directo al prospecto) más degradación limpia en vistas previas estáticas.
  - **WhatsApp directo:** botones y acceso flotante no intrusivo con mensaje prellenado (`https://wa.me/<numero>?text=...`).
  - **Opcional CRM / automatización:** Webhook a Make o Zoho CRM cuando el proyecto lo solicite.

## 4. Reglas no negociables (Anti-"Parece IA" + Calidad + Cumplimiento)

- **Cero estética genérica de plantilla IA:** Prohibidas las filas uniformes de tarjetas blancas con borde fino gris como única composición, gradientes morado-azul genéricos, brillos neón, emojis como iconos, o páginas estáticas sin dirección fotográfica ni arte visual real.
- **Imágenes y gráficos reales en todas las secciones clave:** El Hero y las secciones posteriores deben contar con fotografía editorial coherente, gráficos dinámicos o piezas visuales propias.
- **Redacción humana y cercana (3 actos implícitos):** Español claro para personas no técnicas, sin jerga de consultoría ni menciones literales a marcos teóricos (no escribir "jobs to be done"), títulos en formato oración, **cero guiones largos (M dashes)** y **cero "Lorem ipsum"**.
- **Scroll interactivo y artefactos vivos obligatorios:** Narrativa guiada por scroll (sticky/pinned, Lenis + GSAP ScrollTrigger / CSS `animation-timeline: view()`) y al menos **2 artefactos interactivos útiles del dominio** (calculadoras con gráfico, exploradores con filtros, comparadores).
- **Cumplimiento y accesibilidad:** WCAG 2.1 AA, teclado completo, `prefers-reduced-motion: reduce`, LOPDP Ecuador y Google Consent Mode v2 (`denied` por defecto).

## 5. Equipo de 7 agentes

| # | Archivo de rol | Especialidad | Uso independiente o en cadena |
|---|---|---|---|
| 01 | `agents/01_creative_copy.md` | Benchmark de competidores locales/internacionales, concepto 5 líneas, historia 3 actos y copy humano | Etapa 1 o auditoría de copy |
| 02 | `agents/02_ux_architecture.md` | Hilo de navegación por capítulos, arquitectura CMS, flujos de conversión y responsive | Etapas 1 y 2 o arquitectura |
| 03 | `agents/03_design_system.md` | Kit de marca desde logotipo real, sistema bespoke, `design_tokens.json` y prototipo Gate 2 | Etapa 2 o identidad visual |
| 04 | `agents/04_frontend_engineering.md` | Ingeniería en `/src/`, CMS (`/admin/` + `.pages.yml`), `contact.php` + WhatsApp y paquete de hosting | Etapa 3 o desarrollo |
| 05 | `agents/05_motion_interaction.md` | Scrollytelling (Lenis + GSAP / CSS Scroll-Driven), calculadoras y microinteracciones | Etapas 2 y 3 o interacción |
| 06 | `agents/06_seo_analytics_compliance.md` | SEO técnico, JSON-LD, migración `301`, eventos `dataLayer`, LOPDP Ecuador y Consent Mode v2 | Etapa 3 o auditoría SEO/legal |
| 07 | `agents/07_qa_audit.md` | QA visual real en navegador (`1440×900` y `390×844`), rúbrica Anti-Slop (`>= 85/100`) y cierre | Etapa 4 o QA independiente |

## 6. Pipeline con pruebas verificables por etapas (4 Gates)

1. **Etapa 1 -> GATE 1:** benchmark de competidores y referentes, dirección creativa, kit de marca / pruebas fotográficas en `deliverables/proofs/` y copy real. Pausa para aprobación.
2. **Etapa 2 -> GATE 2:** `design_tokens.json`, `ux_sitemap.md`, `storyboard_scroll.md` y prototipo navegable real `deliverables/proofs/prototype_gate2.html` antes de escribir `/src/`. Pausa para aprobación.
3. **Etapa 3 -> GATE 3:** desarrollo completo en `/src/`, CMS (si fue activado), migración de artículos y redirecciones `301` (si aplica), formularios a correo/WhatsApp y verificación estricta con `bash scripts/verify.sh --audit-site`.
4. **Etapa 4 -> GATE 4:** QA visual real en navegador (`1440×900` y `390×844`), puntaje Anti-Slop `>= 85/100`, `deliverables/qa_report.md`, vista previa publicada y paquete `.zip` listo para SiteGround (o despliegue automático en GitHub/Cloudflare).
