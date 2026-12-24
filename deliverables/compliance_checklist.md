# Checklist de SEO técnico, analítica y cumplimiento normativo: Management Gourmet

Entregable generado por el Agente 06 (`agents/06_seo_analytics_compliance.md`).

## 1. SEO técnico implementado
- [x] `<html lang="es">` declarado en `src/src/layouts/BaseLayout.astro`.
- [x] `<title>` y `<meta name="description">` únicos y alineados al posicionamiento HORECA en `/`, `/privacidad` y `/gracias`.
- [x] `<link rel="canonical">` generado dinámicamente contra `https://www.managementgourmet.com`.
- [x] Etiquetas Open Graph (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url`) y Twitter Card.
- [x] Datos estructurados JSON-LD (`ProfessionalService` con dirección real en Cumbayá, Quito, organización matriz Mentinno y teléfono; más `FAQPage` en la página principal).
- [x] Un solo `<h1>` por página y jerarquía ordenada de encabezados sin saltos.

## 2. LOPDP Ecuador (Ley Orgánica de Protección de Datos Personales)
- [x] Página dedicada `/privacidad` detallando responsable del tratamiento, finalidad, base legitimadora, plazos de conservación y ejercicio de derechos ARCO+ (acceso, rectificación, eliminación, oposición, suspensión y portabilidad).
- [x] Casilla de consentimiento expreso obligatoria y **no premarcada** (`#dg-lopdp`) en el formulario de diagnóstico ejecutivo (`DiagnosticForm.astro`), enlazada directamente a `/privacidad`.
- [x] Enlace visible a Política de Privacidad en el banner de cookies y en el pie de página global.

## 3. Google Consent Mode v2
- [x] Script inline en `<head>` de `BaseLayout.astro` ejecutado antes de cualquier etiqueta de Google Tag Manager con estado por defecto estrictamente denegado:
  - `ad_storage: 'denied'`
  - `analytics_storage: 'denied'`
  - `ad_user_data: 'denied'`
  - `ad_personalization: 'denied'`
  - `functionality_storage: 'granted'`
  - `security_storage: 'granted'`
  - `wait_for_update: 500`
- [x] Banner de consentimiento (`ConsentBanner.astro`) con opciones equilibradas: "Rechazar no esenciales", "Configurar" (modal nativo `<dialog>` con interruptores independientes) y "Aceptar analítica".
- [x] Actualización en tiempo real mediante `gtag('consent', 'update', ...)` y persistencia en `localStorage` (`mg_consent_v2`).
- [x] Revocación disponible en cualquier momento desde el botón "Configurar cookies" en el `<footer>`.

## 4. Analítica y configuración para producción
- [x] Eventos limpios enviados a `window.dataLayer` (sin datos personales sensibles):
  - `diagnostic_form_submit` (incluye `horeca_segment` y `locations_band`)
  - `whatsapp_cta_click` (incluye `location`)
  - `consent_preferences_updated` (incluye estado de consentimiento)
- [ ] **Variable de entorno requerida al publicar en producción:** configurar `PUBLIC_GTM_ID=GTM-XXXXXXX` en el entorno de build para activar la carga automática del contenedor de Google Tag Manager respetando Consent Mode v2.
