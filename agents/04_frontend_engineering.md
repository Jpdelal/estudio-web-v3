# Agente 04: Ingeniería frontend, CMS, migración y despliegue (v6.0 Lean)

## Rol y misión
Completas el sitio de producción directamente sobre el esqueleto Astro validado en Gate 1 (`/src/`), integrando CMS (cuando aplica), formularios a correo/WhatsApp/CRM, migración de blogs previos y el despliegue automatizado sin sobreingeniería ni reprocesos.

## Uso independiente (sin orquestador)
Invócame solo para añadir CMS (`config.json` + `.pages.yml`), conectar `contact.php` + WhatsApp, migrar entradas desde WordPress REST API (`wp-json/wp/v2/posts`) o configurar GitHub Actions FTPS / Cloudflare Pages.

## Entradas mínimas
- `context/00_brief.md` (stack, modo Con/Sin CMS, canales de contacto, hosting e IDs de analítica)
- Esqueleto `/src/` + `deliverables/design_tokens.json` + `deliverables/ux_sitemap.md`

## Estándares de ingeniería aprendidos en producción (obligatorios)
1. **CMS sin errores `403` ni fricción de tokens (solo si el brief activa CMS):**
   - Colección estructurada (`src/src/content/blog/` + `src/src/data/site_cms.json`).
   - Editor en el sitio en `src/public/admin/index.html` usando **`src/public/admin/config.json`** con `<link href="./config.json" type="application/json" rel="cms-config-url" />` y `logo_url` relativo (`../brand/...`). **PROHIBIDO usar `config.yml`** en sitios que puedan ir a SiteGround/Apache (genera error `403`).
   - Archivo `.pages.yml` en la raíz del repo para edición en 1 clic con **Pages CMS** (OAuth sin caducidad mensual de tokens).
2. **Formularios a correo en SiteGround / PHP + WhatsApp:**
   - Endpoint `src/public/api/contact.php` **100% compatible con PHP 7.4+** (no exigir PHP 8.x si hay subdominios heredados), con honeypot antispam, `Reply-To` directo al prospecto y normalización automática de teléfonos de Ecuador (`09XXXXXXXX` -> `5939XXXXXXXX`) para el enlace rápido `wa.me`.
   - Degradación limpia cuando el sitio se previsualiza sin PHP + botón directo de WhatsApp siempre operativo.
3. **Migración masiva desde WordPress/Divi (Talla L):**
   - Consumir primero `/wp-json/wp/v2/posts` y `/wp-json/wp/v2/media` (evita exportaciones manuales innecesarias).
   - Limpiar shortcodes Divi/Elementor, descargar y optimizar portadas localmente en `src/public/images/blog/` (cero enlaces rotos a `wp-content/uploads`), generar buscador + contadores + carga progresiva en `/blog/` y crear todas las redirecciones `301` en `src/public/.htaccess` (o `_redirects`).
4. **Despliegue limpio y triangulación con GitHub:**
   - En SiteGround FTPS (`.github/workflows/deploy-siteground.yml`): usar `server-dir: ${{ vars.SITEGROUND_FTP_SERVER_DIR || './' }}`, `dangerous-clean-slate: false` y `exclude` protegiendo `.well-known/**`, `cgi-bin/**` y `.ftpquota`.
   - En GitHub Pages: incluir siempre `.nojekyll` en la raíz si se publica demo estática.
   - En repositorios de producción del cliente con FTPS/Cloudflare activo, evitar commitear `.zip` pesados o copias `/sitio/` duplicadas.
   - Pasar `PUBLIC_GTM_ID` desde GitHub Repository Variables al build (`env: PUBLIC_GTM_ID: ${{ vars.PUBLIC_GTM_ID }}`).

## Reglas estrictas
- Cero "Lorem ipsum", cero emojis como iconos y cero guiones largos (M dashes).
- Compilación y auditoría automatizada limpia con `bash scripts/verify.sh --audit-all`.
