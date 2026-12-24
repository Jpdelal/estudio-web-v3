# Arquitectura UX y flujos de conversión: Management Gourmet

Proyecto activo: **Management Gourmet**
Stack obligatorio: `Astro + Tailwind CSS + GSAP`
KPI #1: Solicitudes cualificadas de diagnóstico ejecutivo + percepción de autoridad directiva.

## 1. Mapa del sitio y arquitectura de páginas

Para maximizar velocidad, claridad ejecutiva y mantenibilidad en Astro, la versión inicial (MVP de alto impacto) se organiza en una **página principal narrativa de conversión** con anclas limpias más **dos páginas legales/normativas** obligatorias:

| Ruta | Propósito | Prioridad |
|---|---|---|
| `/` | Landing ejecutiva integral de Management Gourmet (Hero, Prueba social, Selector HORECA, 3 Pilares, Metodología, Autoridad, Briefings, FAQ, Diagnóstico) | P0 (Principal) |
| `/privacidad` | Política de privacidad y derechos ARCO+ conforme a LOPDP Ecuador | P0 (Cumplimiento) |
| `/gracias` | Confirmación opcional o estado de agradecimiento tras diagnóstico (si se usa envío clásico) | P1 (Respaldo sin JS) |

### Navegación principal (`<header>` sticky compacto)
Máximo 5 elementos + 1 CTA destacado para mantener escaneabilidad ejecutiva:
1. `Segmentos` (`#segmentos`)
2. `Pilares` (`#pilares`)
3. `Metodología` (`#metodologia`)
4. `Autoridad` (`#autoridad`)
5. `Conocimiento` (`#conocimiento`)
- **CTA fijo a la derecha:** `Agendar diagnóstico` (`#diagnostico`)

En móvil (`< 768px`), un menú nativo accesible con `<button type="button" aria-expanded aria-controls>` y el CTA visible en la barra superior o dentro del menú desplegable.

## 2. Wireframe estructural y jerarquía por sección

| Orden | Sección (`id`) | Objetivo de negocio | Escritorio (`>= 1024px`) | Móvil (`360px - 767px`) |
|---|---|---|---|---|
| 1 | Hero (`#inicio`) | Comunicar posicionamiento inmediato y abrir el embudo de diagnóstico | Grid 12 cols: 7 cols copy + CTAs, 5 cols diagrama interactivo de estado de resultados conectado | 1 columna: eyebrow, H1, subtítulo, CTAs apilados (48px alto), diagrama resumido debajo |
| 2 | Prueba social (`#clientes`) | Generar confianza inmediata con 16 marcas verificadas desde 2005 | Franja sobre `#F9FAFB` con etiqueta superior y grilla tipográfica ordenada (4x4 o 8x2) con bordes sutiles `#ABB5BF` | Grilla compacta de 2 columnas con excelente legibilidad |
| 3 | Selector HORECA (`#segmentos`) | Demostrar dominio real del dolor de cada vertical HORECA | Barra de 4 pestañas accesibles (`role="tablist"`) + panel de 3 columnas (Fricción, Intervención, Resultado) | Pestañas con desplazamiento horizontal (`overflow-x-auto`) + 3 tarjetas apiladas |
| 4 | Diferenciador (`#enfoque`) | Desmarcarse de chefs consultores aislados y agencias de marketing genéricas | Titular de alto impacto a la izquierda (5 cols) + grilla 2x2 de ventajas a la derecha (7 cols) | Titular arriba + 4 tarjetas en columna única |
| 5 | Los 3 Pilares (`#pilares`) | Presentar la oferta mejorada y las 7 especialidades de forma ejecutiva | 3 tarjetas de igual altura sobre `#FFFFFF` con borde superior cyan/azul, tags de especialidades y enlace a `#diagnostico` | 1 columna con separación clara y enlace directo en cada pilar |
| 6 | Metodología (`#metodologia`) | Reducir percepción de riesgo mostrando disciplina financiera (ROI) | Línea de tiempo horizontal en 4 pasos numerados (`01` a `04`) con conector sutil | Lista ordenada vertical con numeración destacada en `#00B8E6` |
| 7 | Autoridad (`#autoridad`) | Respaldar el rigor con Juan Pablo Del Alcázar Ponce (USFQ), Mentinno y New Media | Grid 2 columnas: ficha directiva y credenciales (izquierda) + ecosistema del grupo en 3 nodos (derecha) | Columna única manteniendo credenciales arriba |
| 8 | Conocimiento (`#conocimiento`) | Evidenciar liderazgo intelectual (IA, márgenes, franquicias) | 3 tarjetas editoriales con categoría, titular, síntesis ejecutiva y tiempo de lectura | 1 columna sin carruseles ocultos |
| 9 | FAQ (`#faq`) | Resolver objeciones previas a la reunión | 2 columnas: resumen de contacto lateral (4 cols) + acordeón accesible (8 cols) | Columna única con acordeón nativo accesible |
| 10 | Diagnóstico (`#diagnostico`) | Convertir visitas en prospectos cualificados (KPI #1) | Grid 12 cols: contexto de la sesión y WhatsApp directo (5 cols) + formulario estructurado (7 cols) | Formulario arriba con campos de 48px y bloque de WhatsApp debajo |
| 11 | Pie de página (`footer`) | Datos reales de Quito, enlaces rápidos, LOPDP y preferencias de cookies | 3 columnas: marca y grupo, navegación, contacto y enlaces legales + botón "Configurar cookies" | 1 columna compacta |

## 3. Flujo de conversión del KPI #1 (Formulario de diagnóstico)

### Interacción y preselección inteligente
- Cuando el usuario hace clic en **"Solicitar diagnóstico sobre este pilar"** dentro de cualquiera de los 3 pilares, la página desplaza suavemente hacia `#diagnostico`, preselecciona el reto sugerido en el contexto del formulario y enfoca el primer campo sin perder control del usuario.

### Reglas de validación y estados del formulario
1. **Validación no intrusiva:** Ningún campo muestra error al cargar la página ni mientras el usuario está escribiendo por primera vez. Se valida en `blur` (si fue editado) y en `submit`; los errores se limpian de inmediato en `input` al corregir el valor.
2. **Accesibilidad de errores:** Cada campo inválido recibe `aria-invalid="true"` y enlaza su mensaje específico mediante `aria-describedby`. Si el envío falla por validación, el foco salta al primer campo inválido.
3. **Cumplimiento LOPDP Ecuador:** Casilla de consentimiento expreso no premarcada y obligatoria con enlace visible a `/privacidad`.
4. **Estados claros:**
   - **En espera:** Botón primario `#1E4A72` con texto "Solicitar diagnóstico ejecutivo".
   - **Enviando:** Botón deshabilitado temporalmente para evitar envíos duplicados, texto "Enviando solicitud...".
   - **Éxito:** Panel de confirmación en región `role="status" aria-live="polite"` con resumen del siguiente paso y opción rápida para abrir WhatsApp con el contexto precargado.
   - **Error de red / respaldo:** Mensaje claro en `role="alert"` ofreciendo envío inmediato vía correo (`ecuador@managementgourmet.com`) o WhatsApp (`098 754 5519`) sin borrar los datos escritos por el usuario.

## 4. Banner de consentimiento (LOPDP Ecuador + Consent Mode v2)

- **Estado inicial:** Antes de interacción, todas las señales de Consent Mode v2 permanecen en `denied`.
- **Presentación:** Barra inferior discreta (`role="region" aria-label="Preferencias de privacidad y cookies"`) que no bloquea la lectura del Hero ni degrada el LCP.
- **Opciones equilibradas:** "Aceptar analítica", "Rechazar no esenciales" y "Configurar" (modal nativo `<dialog>` con interruptores independientes para analítica y personalización).
- **Revocación permanente:** Enlace "Configurar cookies" visible en el `<footer>` en todo momento.

## 5. Checklist de accesibilidad estructural

- Un solo `<h1>` en toda la página (titular del Hero) y jerarquía estricta `h1 -> h2 -> h3` sin saltos.
- Landmarks semánticos únicos: `<header>`, `<nav aria-label="Principal">`, `<main>`, `<footer>`, más enlace "Saltar al contenido principal" al inicio del `<body>`.
- Todos los controles interactivos usan elementos nativos (`<button>`, `<a>`, `<input>`, `<select>`, `<textarea>`), con áreas táctiles mínimas de `44px x 44px` (`48px` en campos móviles) y `font-size >= 16px` en inputs para evitar zoom forzado en iOS.
- Indicador `:focus-visible` de alto contraste (`3px solid #00B8E6`, `outline-offset: 2px`).
- Todo movimiento GSAP respeta `prefers-reduced-motion: reduce` mostrando los elementos visibles de inmediato.
