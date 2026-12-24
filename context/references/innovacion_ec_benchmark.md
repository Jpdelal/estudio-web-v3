# Benchmark de interacción y dirección visual: https://innovacion.ec/

Auditoría realizada en navegador real en escritorio (`1440×900`) y móvil (`390×844`), complementada con estándares 2026 de diseño editorial interactivo, scrollytelling y diseño Anti-IA-genérica.

## 1. Por qué `innovacion.ec` se percibe disruptivo y humano (y no como plantilla de IA)

1. **Separación total entre estética de gestión y estética de experiencia:** No usa tarjetas blancas repetitivas sobre fondo gris plano. Construye una puesta en escena editorial con ritmo de capítulos cinematográficos.
2. **Un motivo visual unificador ("Signature"):** Una cinta de lino naranja recorre casi todas las escenas (ciudad de Quito, piedra andina, libro de volcán, reloj antiguo, Cotopaxi, oficina, logotipo 3D). Ese hilo físico convierte fotografía y datos en una sola historia reconocible.
3. **Alternancia deliberada de contrastes por capítulo:**
   - Hero cinematográfico oscuro (`#10141b`) con profundidad de plano (cinta en primer plano pasando *delante* de la tipografía gigante).
   - Banda inclinada (`clip-path: polygon(...)`) con textura de lino naranja (`#e67e22` + `tela.webp`) para prueba social.
   - Escenas oscuras (`#10141b` y ciruela profundo `#382c4d` unidos con `color-mix()`).
   - Quiebre dramático a blanco frío (`#f5f9fa`) únicamente en planes/precios para crear respiración y enfoque comercial.
   - Cierre monumental con fotografía atmosférica (Cotopaxi) + wordmark gigante (`clamp(2.5rem, ..., 13.5rem)`) en el pie de página.
4. **Interacción con utilidad real de negocio (no decoración vacía):**
   - **Hero cinemático ligado al scroll (`900svh`):** El reloj (`22:57` -> `08:00`) y las escenas avanzan con el scroll del usuario, mostrando un caso real en tiempo nocturno hasta la ficha de aprobación humana.
   - **Estimador rápido de ROI (`#cuenta`):** Dos sliders interactivos (`Consultas al día` × `Minutos`) recalculan horas mensuales en tiempo real con `tabular-nums` y reescriben dinámicamente la URL de conversión (`/calculadora-roi?volumen=...&minutos=...`).
   - **Control interactivo de gobernanza (`#metodo`):** Un deslizador ("Mueve el corte") y 7 columnas clicables desplazan una máscara diagonal (`clip-path`) que separa visualmente lo que ejecuta la IA frente a lo que decide tu equipo, invirtiendo contraste de texto en vivo.
   - **Selector de mercado (`#planes`):** Conmutador `Ecuador, USD` / `España, EUR` que actualiza precios y enlaces al vuelo.
   - **Prueba social táctil (`.clientes`):** Logotipos monocromos que revelan color real y elevación sutil al pasar el cursor o al entrar en foco móvil.
5. **Tipografía de autor con contraste expresivo:**
   - Display expresiva (`Unbounded` con tracking negativo `-0.02em` a `-0.06em` y escalas `clamp()` + `cqi`).
   - Lectura limpia (`Roboto` `16px` móvil -> `18px` escritorio).
   - Números técnicos en `JetBrains Mono` con `font-variant-numeric: tabular-nums`.
6. **Arquitectura técnica de movimiento eficiente:**
   - **Lenis** para inercia suave del scroll.
   - **Animaciones nativas ligadas al scroll** (`@supports (animation-timeline: view())`) para parallax de láminas (`-7%` a `7%`) y zoom sutil en tarjetas `4:5` (`scale(1.16)`).
   - Respeto estricto a `@media (prefers-reduced-motion: no-preference)`.

## 2. Hilo de navegación completo mapeado en `innovacion.ec` (12 capítulos)

| # | Sección | Rol narrativo | Mecánica visual e interactiva |
|---|---|---|---|
| 1 | Hero cinema (`.cine`) | Enganche emocional + promesa | Escenario sticky `100lvh` con doble capa y scrub de scroll (reloj + historia nocturna + ficha de aprobación) |
| 2 | Prueba social (`.clientes`) | Confianza inmediata | Banda inclinada con textura táctil + grilla `6×2` (4 y 2 en móvil) con transición monocromo a color |
| 3 | Problemas a soluciones (`#servicios`) | Relevancia operativa | Grilla editorial asimétrica escalonada de tarjetas `4:5` con fotografía real y parallax |
| 4 | Caso de uso (`#casos`) | Prueba concreta de límites | Lámina fotográfica full-bleed + tarjetas bipartitas (color acento "La IA" sobre color profundo "Tu equipo") |
| 5 | Demostración viva (`#scarlett`) | Probar el producto en la página | Split `5fr/7fr` sobre acento sólido con video retrato con play/pause y acceso a interacción en vivo |
| 6 | Calculadora ROI (`#cuenta`) | Cuantificar el dolor con datos propios | Escena full-bleed con scrim direccional + 2 sliders que actualizan horas/mes y el CTA |
| 7 | Método y control (`#metodo`) | Reducir miedo a perder control | Deslizador interactivo con máscara `clip-path` diagonal sobre 7 niveles + proceso de 4 pasos ("Pones / Recibes") |
| 8 | Planes y variables (`#planes`) | Transparencia comercial | Quiebre a superficie clara `#f5f9fa`, selector de mercado y 3 tarjetas con los 3 colores del sistema |
| 9 | Liderazgo (`#quienes-somos`) | Autoridad humana | Retratos editoriales en grilla escalonada asimétrica sobre fondo profundo |
| 10 | FAQ (`#faq`) | Cierre de objeciones | Split `5fr/7fr` con `<details>/<summary>` nativos y microanimación `+`/`-` |
| 11 | Contacto (`#contacto`) | Conversión sin fricción | Escena atmosférica full-bleed a la izquierda + tarjeta de formulario nítida a la derecha |
| 12 | Pie de página (`.rv-pie`) | Cierre memorable de marca | Wordmark display monumental de ancho completo + presencia geográfica + mapa de enlaces |

## 3. Fricciones detectadas en móvil (`390×844`) que nuestro QA debe evitar siempre

1. **Idiomas mezclados en widgets embebidos:** Todo widget o chat debe mantener 100% español consistente.
2. **Chips que parecen botones pero no hacen nada:** Si un elemento visual parece clicable (burbujas de ejemplo, tags de pregunta), debe ejecutar una acción real (por ejemplo precargar el diagnóstico o abrir respuesta) o diseñarse claramente como cita no interactiva.
3. **Header transparente sobre menú móvil abierto:** Al abrir el drawer móvil dentro del Hero, la barra superior debe pasar a fondo sólido para no mezclar el menú con la fotografía del fondo.
4. **Solapamiento de botones flotantes sobre formularios en `390px`:** Ningún launcher flotante debe tapar selects, botones de envío ni campos en pantallas pequeñas.

## 4. Complemento: principios Anti-"Parece IA" (Estándar 2026 del estudio)

- **Definición obligatoria en 5 líneas antes de diseñar:** Producto (sin adjetivos vacíos), Carácter (2 a 3 palabras concretas), Mundo material (texturas, luz, superficies reales), Momentos (2 a 3 piezas ricas de arte/interacción), Firma (1 detalle propio repetido con criterio).
- **Señales prohibidas de plantilla IA:** Gradientes morado-azul genéricos, glows neón, 3 tarjetas blancas idénticas con borde gris como estructura única, emojis usados como iconos, tipografía por defecto sin carácter, y páginas sin dirección fotográfica ni arte visual real.
- **Movimiento con propósito:** Cero animaciones que rebotan o pulsan sin razón; toda animación debe explicar causalidad, profundidad de scroll o respuesta directa a una acción del usuario.
