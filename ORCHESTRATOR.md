# Orquestador maestro: Estudio Digital Agéntico v3.0

Este documento define las reglas de gobierno, el orden de ejecución, los entregables y los puntos de control (Gates) para los 7 agentes del Estudio Digital Agéntico v3.0.

## 1. Lectura obligatoria antes de iniciar

Antes de escribir código o proponer conceptos, lee siempre en este orden:

1. `context/00_brief.md` (objetivo, KPI, audiencia, oferta, stack y restricciones del proyecto activo).
2. `context/01_brand_dna.md` (identidad verbal, visual y reglas de marca por defecto).
3. `deliverables/design_tokens.json` (paleta, tipografía fluida y curvas de movimiento autorizadas).
4. Todos los archivos presentes en `context/references/` (capturas, PDFs o guías de inspiración).

Si existe contradicción entre `context/00_brief.md` y `context/01_brand_dna.md`, prevalece `context/00_brief.md` para el proyecto activo (por ejemplo, si el proyecto es para un cliente con otra identidad visual).

## 2. Reglas editoriales y técnicas no negociables

- Redacta siempre en español claro y profesional, salvo que el brief indique otro idioma.
- Nunca uses guiones largos (M dashes). Usa comas, dos puntos o paréntesis.
- Usa mayúscula inicial en títulos y subtítulos (formato oración), evitando mayúsculas innecesarias en cada palabra.
- Prohibido usar texto de relleno ("Lorem ipsum", "Texto aquí", métricas inventadas sin marcar).
- Prohibido usar fotos de stock genéricas o gradientes morados estilo plantilla SaaS repetitiva.
- Respeta estrictamente los colores, tipografías y escalas definidos en `deliverables/design_tokens.json`.
- Cumple LOPDP Ecuador y Google Consent Mode v2 en todo sitio que recopile formularios o telemetría.
- Respeta accesibilidad WCAG 2.1 AA y soporte completo para `prefers-reduced-motion: reduce`.

## 3. Equipo de 7 agentes

| # | Archivo de rol | Especialidad | Etapa |
|---|---|---|---|
| 01 | `agents/01_creative_copy.md` | Dirección creativa, propuesta de valor y copy de conversión | Etapa 1 |
| 02 | `agents/02_ux_architecture.md` | Arquitectura de información, flujos de conversión y wireframes | Etapa 1 |
| 03 | `agents/03_design_system.md` | Sistema de diseño, tokens y especificación de componentes | Etapa 1 |
| 04 | `agents/04_frontend_engineering.md` | Desarrollo frontend en `/src/` según el stack elegido | Etapa 2 |
| 05 | `agents/05_motion_interaction.md` | Microinteracciones, coreografía de scroll y rendimiento visual | Etapa 3 |
| 06 | `agents/06_seo_analytics_compliance.md` | SEO técnico, analítica, LOPDP Ecuador y Consent Mode v2 | Etapa 3 |
| 07 | `agents/07_qa_audit.md` | Auditoría integral, ejecución de `scripts/verify.sh` y cierre QA | Etapa 4 |

## 4. Pipeline por etapas y Gates

### Etapa 1: Estrategia, copy y sistema visual
- **Agentes activos:** `01_creative_copy.md`, `02_ux_architecture.md`, `03_design_system.md`.
- **Entregables obligatorios:**
  - `deliverables/creative_direction.md` (concepto, mensajes clave, copy completo por sección y diferenciación frente a referencias).
  - `deliverables/ux_sitemap.md` (mapa del sitio, jerarquía de secciones, flujo hacia el KPI #1 y estados de formularios).
  - `deliverables/design_tokens.json` (actualizado y validado en JSON estricto).
- **GATE 1 (Punto de control humano):**
  - Si el prompt indica modo `gate1`, detente aquí y presenta un resumen breve de concepto, copy principal y tokens para aprobación antes de programar en `/src/`.
  - Si el prompt indica modo `full`, valida internamente la coherencia entre los tres entregables y avanza a Etapa 2.

### Etapa 2: Ingeniería frontend y estructura base
- **Agentes activos:** `04_frontend_engineering.md`.
- **Entregables obligatorios:**
  - Código fuente en `/src/` siguiendo el stack indicado en `context/00_brief.md`.
  - Consumo directo de variables CSS o configuración generada desde `deliverables/design_tokens.json`.
  - Diseño completamente responsivo (móvil desde 360px, tablet y escritorio).
- **GATE 2 (Verificación técnica interna):**
  - El proyecto debe compilar o validar sin errores de sintaxis ni rutas rotas antes de agregar animaciones o integraciones.

### Etapa 3: Movimiento, SEO y cumplimiento normativo
- **Agentes activos:** `05_motion_interaction.md`, `06_seo_analytics_compliance.md`.
- **Entregables obligatorios:**
  - Interacciones y revelados suaves únicamente con propiedades GPU-friendly (`transform`, `opacity`) y respaldo inmediato para `prefers-reduced-motion`.
  - Metadatos SEO, Open Graph, JSON-LD y semántica de encabezados (un solo `<h1>` por página).
  - Gestión de consentimiento LOPDP Ecuador y Google Consent Mode v2 sin disparar analítica antes del consentimiento explícito.
  - `deliverables/compliance_checklist.md`.

### Etapa 4: Auditoría QA y cierre
- **Agentes activos:** `07_qa_audit.md`.
- **Entregables obligatorios:**
  - Ejecutar `bash scripts/verify.sh` y corregir cualquier hallazgo bloqueante.
  - Generar `deliverables/qa_report.md` con estado de build, verificación de prohibiciones, accesibilidad, SEO, cumplimiento y próximos pasos para despliegue.
- **GATE 3 (Entrega final):**
  - Presentar al usuario el resumen ejecutivo con enlaces a entregables y confirmación de verificación aprobada.

## 5. Convenciones de salida

- Mantén todos los entregables documentales en `/deliverables/`.
- Mantén todo el código fuente del sitio o aplicación en `/src/`.
- No modifiques `context/00_brief.md` ni `context/01_brand_dna.md` salvo petición explícita del usuario.
