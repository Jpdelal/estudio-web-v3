# Análisis de benchmark real: innovacion.ec frente a managementgourmet.com

Entregable de la Etapa 1 (Agente 01 y Agente 02) basado en auditoría directa en navegador real (`1440×900` y `390×844`).

## 1. Qué tomamos del hilo de navegación de `https://innovacion.ec/`

1. **Puesta en escena por capítulos con alternancia de contrastes:** en lugar de un fondo blanco monótono, alterna negro editorial, banda inclinada de color acento táctil (`clip-path`), escenas fotográficas oscuras con scrim direccional, un quiebre claro estratégico para lectura comercial y un cierre monumental con tipografía display gigante.
2. **Hero cinematográfico ligado al scroll:** escenario sticky con profundidad de plano, progresión narrativa vinculada al scroll (de la operación nocturna al resultado aprobado en el escritorio del director) y barra superior transparente que gana fondo sólido al cruzar el primer corte.
3. **Interacción con valor de negocio real:**
   - Calculadora con sliders en vivo (`tabular-nums`) que traduce una fricción operativa en impacto mensual/anual y precarga automáticamente el embudo de diagnóstico.
   - Control deslizante interactivo ("Mueve el corte") con máscara diagonal `clip-path` que demuestra control humano sobre la automatización y la IA.
   - Prueba social táctil (marcas en tinta monocroma que revelan contraste pleno al interactuar).
4. **Arquitectura de movimiento fluida y nativa:** scroll suave con Lenis + parallax CSS nativo (`@supports ((animation-timeline: scroll()) and (animation-range: 0% 100%))`) + respeto real a `prefers-reduced-motion: no-preference`.

## 2. Qué brechas del sitio actual `https://www.managementgourmet.com/` vamos a superar

- **Activos reales que conservamos y potenciamos:** trayectoria desde 2005, 16 marcas verificadas (Krispy Kreme México, Crepes & Waffles, Applebee's, TGI Fridays, Segundo Muelle, Patio Andaluz, Vértigo Rooftop, Hotel Carvallo, Los Troncos, Cassave, Bhoga, Pícaro, PP Botella, Biscuits by Nané, CH Farina, Recetas Nestlé), dirección de Juan Pablo Del Alcázar Ponce (docente de posgrados USFQ), respaldo de Mentinno (datos e IA) y New Media (performance y CRM, Google Partner), línea diferenciadora ("Un chef consultor mejora el plato. Una agencia llena la sala. Nosotros conectamos ambos con tu estado de resultados") y datos reales de Quito (`098 754 5519`, `ecuador@managementgourmet.com`).
- **Debilidades que eliminamos:** apariencia de plantilla estática tradicional, 7 servicios listados de forma plana sin historia visual, ausencia de fotografía editorial coherente, falta de herramientas interactivas para que un director HORECA cuantifique su fuga de margen antes de pedir reunión, y formulario sin cualificación conectada.

## 3. Errores móviles observados en el benchmark que evitaremos desde el diseño

1. Header transparente al abrir el menú móvil sobre el Hero (el nuestro pasará a fondo sólido inmediato al abrir el drawer).
2. Textos mezclados en inglés dentro de widgets embebidos (100% español consistente en toda la experiencia).
3. Chips visuales que parecen clicables sin acción real (todo elemento con aspecto interactivo ejecutará una acción concreta).
4. Botones flotantes tapando campos de formulario en `390×844` (zona de conversión completamente despejada en móvil).
