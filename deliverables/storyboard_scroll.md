# Storyboard de scroll, movimiento y microinteracciones: Management Gourmet (v4.0)

Entregable del Agente 05 (`agents/05_motion_interaction.md`) para validación en **GATE 2** antes de implementar `/src/`.

## 1. Filosofía de movimiento
- **Scroll con peso editorial:** inercia suave mediante **Lenis** en producción (`/src/`), desactivada automáticamente cuando el usuario activa `prefers-reduced-motion: reduce`.
- **Propiedades seguras de compositor:** únicamente `transform` (`translate`, `scale`), `opacity` y `clip-path`. Cero animaciones de `width`, `height`, `top` o `margin`.
- **Opt-in accesible:** toda animación espacial de scroll se habilita dentro de `@media (prefers-reduced-motion: no-preference)`; en modo reducido todo el contenido permanece visible (`opacity: 1`), nítido y completamente funcional.

## 2. Guion de scroll capítulo por capítulo

### Capítulo 1: Hero cinema ligado al scroll (`#inicio`)
- **Escritorio (`>= 1024px`):** contenedor de `240svh` con escenario interno `position: sticky; top: 0; height: 100svh`.
- **Progresión vinculada al scroll (0% -> 100%):**
  - `0% - 33%` (`19:30 · Servicio al 100%`): la fotografía del pase (`mg_hero_service.jpg`) aparece a escala `1.06`, H1 y CTAs están visibles de inmediato (protegiendo LCP) y la línea de luz cobre marca el inicio.
  - `34% - 66%` (`22:45 · Desvío de merma detectado`): la foto se desliza sutilmente (`scale 1.02`, `translateY(-2%)`) mientras entra la tarjeta contextual de alerta en vivo (*"Local 03: desviación +4,2% en proteínas antes del cierre"*).
  - `67% - 100%` (`08:00 · Decisión lista en tu escritorio`): se muestra la tarjeta de estado de resultados resuelto (*"Ahorro proyectado activado · Pendiente de aprobación directiva"*) preparando la entrada a la banda diagonal de marcas.
- **Móvil (`< 1024px`):** sin pinning largo que canse el pulgar; el Hero ocupa `min-height: 92svh` con selector interactivo directo de las 3 marcas horarias (`19:30` / `22:45` / `08:00`) para explorar la historia en un toque.

### Capítulo 2: Banda inclinada de marcas (`#clientes`)
- Corte geométrico `clip-path: polygon(0 3.2vw, 100% 0, 100% calc(100% - 3.2vw), 0 100%)` solapado `-3.2vw` sobre los capítulos adyacentes.
- Microinteracción en cada marca: transición suave de opacidad/contraste (`0.22s`) y elevación `translateY(-2px)` en hover y foco.

### Capítulos 3 y 5: Láminas fotográficas y tarjetas `3:4` con CSS Scroll-Driven Animations
- Implementación nativa dentro de `@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))` (con `animation-timeline` y `animation-range` declarados siempre después del shorthand `animation`):
  - Láminas full-bleed (`#calculadora` y `#diagnostico`): parallax vertical suave `-6%` -> `+6%` sobre el eje `view()`.
  - Tarjetas editoriales `3:4` (`mg_card_kitchen_precision.jpg`, `mg_card_multiunit_bar.jpg`): zoom contenido `scale(1.12)` -> `scale(1.0)` al entrar en viewport.
  - Navegadores sin soporte: degradación progresiva elegante sin librerías polyfill inestables.

### Capítulo 6: Control deslizante "Mueve la línea de control" (`#control`)
- Máscara diagonal cobre impulsada por variable CSS `--cut-pct` (`transition: clip-path 420ms cubic-bezier(0.2, 0.75, 0.25, 1)`).
- Al mover `<input type="range" min="1" max="6">` o hacer clic en cualquiera de las 6 columnas, la máscara barre horizontalmente en escritorio (y verticalmente en móvil `<= 768px`), invirtiendo el contraste tipográfico y actualizando la lectura viva (`aria-live="polite"`).
- El indicador `:focus-visible` se dibuja en un contenedor sin recorte `clip-path` para garantizar foco visible WCAG AA.

### Capítulo 10: Modal de cookies y cierre
- Modal nativo `<dialog>` con transición discreta (`transition-behavior: allow-discrete` y `@starting-style`) cuando el navegador lo soporta.
- Wordmark monumental `MANAGEMENT GOURMET` al cierre con tracking ajustado `-0.05em` y línea cobre superior.
