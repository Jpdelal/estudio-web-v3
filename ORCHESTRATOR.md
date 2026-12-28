# Orquestador maestro: Mentinno Vértice v6.0 (Arquitectura Lean)

Sistema operativo multi-agente optimizado para construir, migrar y publicar sitios web de alto impacto con **60% menos reprocesos y consumo de tokens**, sin estética genérica de IA y con triangulación limpia entre **GitHub, CMS, hosting y analítica**.

---

## 1. Tres tallas de ejecución (evitar sobreingeniería)

Elige siempre el perfil más pequeño que resuelva el objetivo del cliente (definido en `index.html` v6.0 y `context/00_brief.md`):

| Talla | Cuándo usarla | Gates activos | Agentes mínimos |
| :--- | :--- | :--- | :--- |
| **Talla S · Express (Landing sin CMS)** | Campañas, lanzamientos o validación rápida sin blog. | **Gate 0** (Pre-Flight) -> **Gate 2** (Sitio real + QA único) | 01, 03, 04, 06, 07 |
| **Talla M · Corporativo + CMS** | Empresas con varios servicios, blog administrable y posicionamiento orgánico. | **Gate 0** -> **Gate 1** (Copy + Esqueleto Astro vivo) -> **Gate 2** (Producción + SEO/AEO + QA) | Los 7 agentes |
| **Talla L · Renovación y migración 301** | Reemplazo de WordPress/Divi existente conservando artículos y SEO. | **Gate 0** -> **Gate 1** -> **Gate 2** + escaneo WP API + 301 + FTPS/Cloudflare | Los 7 agentes + protocolo multi-agente |

---

## 2. Reglas de oro y triangulación obligatoria

1. **Estilo Mentinno solo en el panel admin:** `#1E4A72`, `#00B8E6`, Montserrat y Open Sans pertenecen únicamente a `index.html` y materiales propios de Mentinno. Todo cliente recibe identidad propia derivada de su logotipo real.
2. **Cero prototipos desechables:** en Gate 1 NO se programa un HTML vanilla paralelo para tirarlo después. Se construye directamente el **esqueleto real en Astro (`/src/`)** (Hero + 1 bloque + 1 herramienta) y sobre ese mismo código se completa producción.
3. **GitHub es la única fuente de verdad:** nunca editar archivos directo en el hosting sin sincronizar a GitHub. Cada cliente nace en su **propio repositorio limpio** creado desde esta plantilla (sin commitear `.zip` pesados ni carpetas de vista previa duplicadas una vez activo el despliegue automático).
4. **Protocolo de colaboración multi-agente (cero conflictos en `main`):**
   - **Agente de ingeniería (Antigravity / Claude Code):** dueño exclusivo del repositorio GitHub (`src/`, SEO/AEO, `verify.sh`, merges a `main`).
   - **Agente de navegador autenticado (Claude Computer Use):** dueño exclusivo de paneles externos con sesión humana (backups en SiteGround, cuenta FTP, Google Search Console, GTM/GA4, Google Drive). Si propone código, abre rama `cu/*` y Pull Request; nunca empuja directo a `main` en paralelo.
5. **Escritura humana y cero muletillas de IA:** obligatoria la **Prueba de los 3 segundos** (qué haces, para quién y qué resultado logra), español natural en formato oración, **cero guiones largos (M dashes)**, **cero "Lorem ipsum"** y **cero clichés de IA** (verificados automáticamente por `scripts/verify.sh`).
6. **Compatibilidad real de hosting y CMS desde el día 1:**
   - CMS siempre con `src/public/admin/config.json` (nunca `.yml`, que da `403` en SiteGround/Apache) + `.pages.yml` (Pages CMS como editor principal sin caducidad de token cada 30 días).
   - `src/public/api/contact.php` compatible con PHP 7.4+ (nunca exigir subir PHP si existen subdominios heredados) y normalización automática de teléfonos de Ecuador (`09...` -> `5939...`).
   - En SiteGround FTPS: `server-dir: './'` por defecto y exclusiones obligatorias (`.well-known/**`, `cgi-bin/**`, `.ftpquota`).

---

## 3. Pipeline Lean de 3 Gates (en lugar de 4 + reprocesos)

### Gate 0 · Pre-Flight y checklist de requerimientos (Antes de gastar tokens)
- Validar en `context/00_brief.md` los insumos disponibles: logotipo real, lista exacta de servicios, URL actual (si hay migración), correo receptor y WhatsApp, hosting destino, modo Con/Sin CMS e IDs de analítica (`PUBLIC_GTM_ID` / GA4 / Search Console).
- Si falta un insumo crítico (ej. logotipo o lista de servicios), pedirlo **antes** de diseñar.

### Gate 1 · Estrategia, copy humano, kit de marca y esqueleto Astro vivo
- **Agentes:** `01_creative_copy.md`, `02_ux_architecture.md`, `03_design_system.md`, `05_motion_interaction.md`.
- **Entregables verificables:**
  - `deliverables/creative_direction.md` (benchmark de competidores, manifiesto de 5 líneas y copy validado con Prueba de los 3 segundos).
  - `deliverables/brand_kit/` + `deliverables/design_tokens.json` + serie fotográfica coherente en `src/public/images/`.
  - **Esqueleto real navegable en `/src/`** (Hero + 1 capítulo de contraste + 1 artefacto interactivo) para aprobación visual directa del cliente sin código desechable.

### Gate 2 · Producción completa, SEO/AEO de fábrica, QA único y despliegue
- **Agentes:** `04_frontend_engineering.md`, `05_motion_interaction.md`, `06_seo_analytics_compliance.md`, `07_qa_audit.md`.
- **Entregables verificables:**
  - Sitio completo en `/src/` incluyendo **páginas individuales SEO/AEO de servicios (`/servicios/[slug]/`)**, CMS (`config.json` + `.pages.yml` si aplica), migración de artículos + redirecciones `301` (si es Talla L), `sitemap.xml.ts`, `robots.txt`, `llms.txt`, `seo.ts` (`title <= 60`, `description <= 155`, canonical con `/`), `PUBLIC_GTM_ID` + Consent Mode v2 + LOPDP Ecuador.
  - Ejecución limpia de `bash scripts/verify.sh --audit-all` (`0 errores`).
  - **1 sola pasada de QA en navegador real** (`1440×900` y `390×844`) verificando 0 imágenes rotas, 0 desbordes, 0 solapamientos de WhatsApp/banners, Anti-Slop `>= 85/100` y emisión de `deliverables/qa_report.md`.
  - Despliegue vía GitHub Actions (FTPS SiteGround / Cloudflare Pages) o `.zip` limpio para entrega manual.

---

## 4. Invocación de agentes independientes (modo modular)

Cualquiera de los 7 archivos en `agents/` puede ejecutarse de forma aislada sin correr el orquestador completo:
- **Solo mejorar textos:** invocar `agents/01_creative_copy.md`.
- **Solo diseñar kit de marca desde un logotipo:** invocar `agents/03_design_system.md`.
- **Solo implementar CMS, correo PHP o migración:** invocar `agents/04_frontend_engineering.md`.
- **Solo auditoría y corrección SEO/AEO/Analytics/LOPDP:** invocar `agents/06_seo_analytics_compliance.md`.
- **Solo QA visual y Anti-Slop sobre una URL o build:** invocar `agents/07_qa_audit.md`.
