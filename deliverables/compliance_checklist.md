# Checklist de SEO técnico, analítica y cumplimiento normativo: Management Gourmet (v4.1)

Entregable actualizado por el Agente 06 (`agents/06_seo_analytics_compliance.md`) para la versión final de producción en `/src/`.

## 1. SEO técnico implementado
- [x] `<html lang="es">` y `<link rel="canonical">` contra `https://www.managementgourmet.com` en todas las rutas (`/`, `/blog`, `/blog/[slug]`, `/privacidad`, `/gracias`).
- [x] Etiquetas Open Graph y Twitter Card con `og:image` real (`/images/mg_hero_service.jpg` en inicio y portada propia en cada artículo del blog).
- [x] Datos estructurados JSON-LD: `ProfessionalService` global (con logotipo real y dirección en Cumbayá, Quito), `FAQPage` en inicio y `BlogPosting` en cada artículo de `/blog/[slug]`.
- [x] Favicon oficial derivado del logotipo real (`/brand/isotipo_mg_dark.png`).

## 2. LOPDP Ecuador y Google Consent Mode v2
- [x] Página dedicada `/privacidad` con responsable del tratamiento, finalidad y derechos ARCO+.
- [x] Casilla de autorización expresa obligatoria y **no premarcada** (`#dg-lopdp`) en `DiagnosticForm.astro`.
- [x] Estado inicial estrictamente denegado (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization: 'denied'`) en `<head>` antes de GTM.
- [x] Banner discreto (`ConsentBanner.astro`) + modal nativo `<dialog>` verificado en navegador real + enlace permanente "Configurar cookies" en el `<footer>`.

## 3. Analítica de interacción (sin datos personales sensibles)
- [x] Eventos enviados a `window.dataLayer`: `roi_calculator_used`, `service_category_filtered`, `diagnostic_form_submit`, `whatsapp_cta_click` y `consent_preferences_updated`.
- [ ] **Al publicar en producción (`managementgourmet.com`):** configurar variable `PUBLIC_GTM_ID=GTM-XXXXXXX` en Cloudflare Pages / Vercel para cargar el contenedor de GTM respetando Consent Mode v2.
