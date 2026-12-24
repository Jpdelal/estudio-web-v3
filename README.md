# Estudio Digital Agéntico v4.0 (Panel Mentinno)

Sistema multiagente de diseño y desarrollo web de alto impacto visual, interacción disruptiva, dirección fotográfica real y validación por etapas antes de escribir código.

## Principio clave de v4.0

- La identidad de **Mentinno** (`#1E4A72`, `#00B8E6`, Montserrat/Open Sans) se usa **únicamente en el panel de administración (`index.html`)**.
- Cada sitio cliente diseña un **sistema visual bespoke** (contraste alternado oscuro/acento/claro, fotografía o arte editorial real con motivo visual unificador, scrollytelling con Lenis / GSAP / CSS Scroll-Driven Animations y mínimo 2 artefactos interactivos del dominio), guiado por el benchmark real de `https://innovacion.ec/`.

## Flujo con 4 Gates verificables

1. **Etapa 1 -> GATE 1 (Concepto, benchmark real, copy y pruebas de arte):**
   - Navegación real de referencias (`deliverables/benchmark_analysis.md`), manifiesto Anti-Slop de 5 líneas (`deliverables/creative_direction.md`) y **2 a 3 imágenes de dirección de arte** en `deliverables/proofs/`.
2. **Etapa 2 -> GATE 2 (Sistema visual + prototipo interactivo ANTES de `/src/`):**
   - `deliverables/design_tokens.json`, `deliverables/ux_sitemap.md`, `deliverables/storyboard_scroll.md` y **prototipo navegable real** (`deliverables/proofs/prototype_gate2.html`) para validar estética, fotografía, scroll e interacción antes de programar.
3. **Etapa 3 -> GATE 3 (Ingeniería en `/src/`, scrollytelling, medios y cumplimiento):**
   - Código completo con activos visuales reales en `src/public/images/`, scroll interactivo, SEO, JSON-LD, LOPDP Ecuador y Google Consent Mode v2.
4. **Etapa 4 -> GATE 4 (QA visual real en navegador Desktop + Mobile):**
   - Pruebas reales en `1440×900` y `390×844` (imágenes cargadas, 0 desbordamientos, 0 solapamientos móviles, interacción real, puntuación Anti-Slop >= 85/100) y `bash scripts/verify.sh --audit-site`.

## Verificación rápida

```bash
bash scripts/verify.sh              # Verificación del estudio base
bash scripts/verify.sh --audit-site # Auditoría estricta de sitio terminado (exige imágenes reales, scroll y pruebas)
```
