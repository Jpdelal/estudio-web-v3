# Arquitectura UX y mapa de navegación v4.0: Management Gourmet

Proyecto activo: **Management Gourmet** (respaldado por Mentinno y New Media LATAM)
Estándar: Estudio Digital Agéntico v4.0 (hilo narrativo editorial interactivo, fotografía real, 0 plantillas planas)

## 1. Arquitectura de rutas y comportamiento del Header

- **`/` (Sitio principal narrativo de 10 capítulos):** experiencia continua de scrollytelling e interacción real orientada al KPI #1 (solicitudes cualificadas de diagnóstico ejecutivo + autoridad directiva).
- **`/privacidad`:** política de privacidad y derechos ARCO+ conforme a LOPDP Ecuador.
- **`/gracias`:** confirmación estática de respaldo sin JavaScript.

### Header sticky adaptativo (corrigiendo la fricción móvil detectada en el benchmark)
- **Sobre el Hero (`#inicio`):** fondo transparente sobre la fotografía oscura para máxima inmersión (`height: 76px` escritorio, `64px` móvil).
- **Al superar el Hero:** transición suave a fondo sólido `#0E1013` con borde hairline `rgba(246, 242, 234, 0.12)`.
- **Regla estricta en móvil (`<= 1023px`):** en cuanto el usuario pulsa `Menú`, tanto el drawer como la barra superior pasan **inmediatamente** a fondo sólido `#0E1013` (nunca queda transparente sobre el cielo o la cocina del Hero).
- **Destinos de navegación (5 + 1 CTA):** `Segmentos` (`#segmentos`), `Calculadora` (`#calculadora`), `Control IA` (`#control`), `Pilares` (`#pilares`), `Autoridad` (`#autoridad`) + CTA degradado cobre `Diagnóstico` (`#diagnostico`).

## 2. Mapa de capítulos, ritmo de contrastes y adaptación responsive

| # | Capítulo (`id`) | Superficie | Escritorio (`1440×900`) | Móvil (`390×844`) |
|---|---|---|---|---|
| 1 | Hero cinema (`#inicio`) | Basalto `#0E1013` + `mg_hero_service.jpg` | Contenedor `260svh` con escenario `sticky 100svh`: progreso `19:30` -> `22:45` -> `08:00`, tarjeta flotante de alerta y H1 monumental a la izquierda | Altura compacta (`100svh` directo sin scroll excesivo), H1 visible arriba del pliegue, pasos narrativos legibles en selector rápido |
| 2 | 16 marcas desde 2005 (`#clientes`) | Banda diagonal `clip-path` cobre `#C86428` con textura fina | Grilla `4×4` con tipografía sobria en tinta oscura que eleva contraste al hover/foco | Grilla `2×8` limpia con márgenes cómodos y `0` desbordamiento |
| 3 | Verticales HORECA (`#segmentos`) | Basalto -> puente vino espresso `#26171E` | Grilla editorial asimétrica escalonada con 2 láminas `3:4` (`mg_card_kitchen_precision.jpg`, `mg_card_multiunit_bar.jpg`) con parallax + selector interactivo de 4 verticales | 1 columna con selector horizontal desplazable (`overflow-x-auto`) y lámina superior |
| 4 | Tesis diferenciadora (`#enfoque`) | Basalto `#0E1013` + franja editorial | Titular monumental + 2 bloques bipartitos (cobre: *"Lo que medimos y automatizamos"* / vino espresso: *"Lo que decide tu dirección"*) | Columna única apilada |
| 5 | **Artefacto #1:** Fuga de margen (`#calculadora`) | Escena `mg_scene_hotel_table.jpg` + scrim izquierdo | Split `6fr/6fr` sobre lámina full-bleed con parallax: 3 sliders en vivo (`tabular-nums`) a la izquierda + impacto anual y CTA dinámico | Fondo fotográfico con velo uniforme `rgba(14,16,19,0.86)` + sliders táctiles de `44px` de área |
| 6 | **Artefacto #2:** Línea de control (`#control`) | Vino espresso `#26171E` + máscara cobre diagonal | Slider `"Mueve la línea de control"` + 6 columnas horizontales clicables barridas por `clip-path` cobre + 4 pasos de retorno (`Pones / Recibes`) | Stack vertical de 6 filas con barrido vertical de máscara cobre (inspirado en `#metodo` móvil de `innovacion.ec`) |
| 7 | Los 3 pilares (`#pilares`) | **Quiebre a papel hueso `#F4EFE6`** | 3 bloques en las 3 superficies del sistema (cobre, vino espresso, basalto) agrupando las 7 especialidades | 1 columna con botones `48px` que precargan el diagnóstico |
| 8 | Autoridad y briefings (`#autoridad`) | Vino espresso `#26171E` | Split asimétrico `7fr/5fr`: Juan Pablo Del Alcázar Ponce (USFQ) + ecosistema Mentinno/New Media/Google Partner + 3 briefings clicables | 1 columna manteniendo credenciales arriba |
| 9 | FAQ (`#faq`) | Degradado vino espresso a basalto `#0E1013` | Split `5fr/7fr` con `<details>/<summary>` nativos y signo `+`/`−` | 1 columna |
| 10 | Diagnóstico y cierre (`#diagnostico` + `footer`) | Escena `mg_scene_quito_dusk.jpg` + tarjeta papel hueso `#F4EFE6` | Fotografía atmosférica de Quito a la izquierda + tarjeta de formulario cualificado a la derecha + wordmark monumental `MANAGEMENT GOURMET` en footer | Formulario limpio de ancho completo con **0 widgets flotantes tapando selects o botones** |

## 3. Flujo conectado de conversión (KPI #1)

- Mover los sliders en `#calculadora` o elegir un nivel en `#control` **actualiza el estado global del diagnóstico**: al hacer clic en el botón de CTA, el sitio baja suavemente a `#diagnostico`, pre-llena el número de locales, la estimación orientativa y el reto seleccionado, y deja listo el envío cualificado (con LOPDP Ecuador no premarcada, respaldo por WhatsApp `098 754 5519` y correo `ecuador@managementgourmet.com`).
- Ningún chip ni burbuja visual será decorativo sin acción: cada tarjeta o píldora de briefing/pilar lleva a una acción real comprobable.
