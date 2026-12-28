# Evaluación integral, auditoría de triangulaciones y premortem (Mentinno Vértice v5.1 -> v6.0 Lean)

Este documento analiza de forma crítica todo el proceso real vivido en el desarrollo y publicación de `www.managementgourmet.com`, identifica las causas raíz de reprocesos y consumo innecesario de tiempo y tokens, valida las triangulaciones técnicas (GitHub, CMS, hosting, rendimiento y colaboración multi-agente) y establece el rediseño **v6.0 Lean**.

---

## 1. Post-mortem honesto: dónde se fue el tiempo y los tokens

Aunque el resultado final en `www.managementgourmet.com` es sólido (101 páginas indexables, 90 artículos migrados, CMS operativo, FTPS automático y QA 95/100), **aproximadamente entre el 55% y el 65% del esfuerzo total se consumió en reprocesos evitables**:

| Fricción detectada en el proceso real | Costo en tiempo y tokens | Causa raíz | Solución aplicada en v6.0 Lean |
| :--- | :--- | :--- | :--- |
| **1. Arranque sin insumos críticos (Pre-Flight)** | 3 ciclos de rediseño (v1 sin logo ni fotos -> v2 sin los 8 servicios -> v3 sin los 87 artículos ni hosting definido). | El formulario inicial (`index.html` v3/v4) no exigía un checklist previo de logotipo, servicios reales, hosting, correo, WhatsApp ni analítica (GTM/GA4). | **Gate 0 (Pre-Flight obligatorio)** dentro de `index.html` v6.0 con semáforo de insumos antes de gastar tokens en diseño o código. |
| **2. Doble construcción (Prototipo HTML desechable + reescritura en Astro)** | ~35% del esfuerzo de ingeniería duplicado. | Gate 2 obligaba a programar un `prototype_gate2.html` completo en HTML/CSS vanilla y luego rehacerlo desde cero en Astro + Tailwind en Etapa 3. | **Gate 1 directo en Astro real:** el prototipo navegable (Hero + 1 bloque + 1 herramienta) se construye directamente sobre `/src/` y se continúa sin descartar código. |
| **3. Copy con muletillas de IA en el primer intento** | 1 ciclo entero de auditoría, reescritura, recompilación y re-despliegue. | Las reglas pedían "tono cercano" pero no prohibían explícitamente fórmulas de IA (`"X hace A. Y hace B. Nosotros..."`, `"Acto 1"`, `"primera conversación"`). | **Prueba de los 3 segundos + Lista negra anti-IA** automatizada y bloqueante en `scripts/verify.sh` desde el día 1. |
| **4. Problemas de infraestructura SiteGround descubiertos en producción** | 3 ciclos extra (error `403` en `config.yml`, ruta `server-dir` en FTPS, advertencia PHP 7.4 con subdominios). | El Agente 04 generaba `config.yml` y `server-dir: /public_html/` sin perfilar reglas reales de SiteGround. | **Configuración probada de fábrica:** Sveltia CMS en `config.json` (anti-403), `contact.php` compatible PHP 7.4+ con WhatsApp `593`, `server-dir: './'` y exclusiones seguras. |
| **5. SEO/AEO y páginas de servicios dejados para post-lanzamiento** | 2 ciclos extra tras salir a producción (`sitemap.xml`, `robots.txt`, 92 canonicals sin `/`, 82 títulos largos, 8 páginas de servicio). | El Agente 06 no tenía una capa automatizada en `BaseLayout` + `seo.ts` + `sitemap.xml.ts` + auditoría automática en `verify.sh`. | **SEO/AEO 100% de fábrica:** `seo.ts`, `sitemap.xml.ts`, `robots.txt`, `llms.txt`, páginas `/servicios/[slug]/` y auditoría automática en `verify.sh --audit-all`. |
| **6. Mezcla de plantilla del estudio y sitio del cliente en un mismo repo** | Repositorio inflado (`14 MB` de `.zip` + copia duplicada `/sitio/` en cada commit), 3 builds por cada cambio. | No se separó el repositorio plantilla (`mentinno-vertice`) del repositorio de producción del cliente (`cliente-web`). | **Separación limpia:** 1 repo liviano de plantilla (Template Repository) y 1 repo por cliente sin commitear `.zip` ni builds duplicados. |

---

## 2. Validación de triangulaciones críticas

### A. Triangulación GitHub <-> CMS <-> Hosting (SiteGround / Cloudflare)
- **Fuente única de verdad:** GitHub (`main`) manda siempre. Ningún cambio debe quedar "solo en SiteGround" porque el siguiente despliegue FTPS lo sobrescribiría.
- **CMS dual sin bloqueos:**
  - Usar siempre `/admin/config.json` (nunca `.yml` en SiteGround/Apache, donde genera `403`).
  - Usar **Pages CMS** (`app.pagescms.org` con `.pages.yml`) como acceso principal para clientes no técnicos (OAuth de GitHub sin tokens que expiran cada 30 días), y `/admin/` como respaldo con token fino de vigencia de 1 año.
- **Protección FTPS obligatoria:** `server-dir: './'`, `dangerous-clean-slate: false`, y `exclude` para `.well-known/**`, `cgi-bin/**`, `.ftpquota`. Versionar `llms.txt` dentro de `src/public/llms.txt` para que no viva desconectado del repositorio.

### B. Triangulación de rendimiento y caché
- **Arquitectura estática Astro:** elimina PHP/MySQL/WordPress del recorrido público, mejorando drásticamente `TTFB`, `LCP` y seguridad.
- **Caché de SiteGround:** configurar `Cache-Control` corto en HTML (`5 min`) y largo en `/_astro/*` e imágenes (`1 año`), recordando purgar Caché dinámica/CDN tras cambios estructurales importantes.
- **Ahorro de recursos:** no compilar ni commitear `.zip` de respaldo ni carpetas `/sitio/` en cada push una vez activo el despliegue automático por GitHub Actions.

### C. Triangulación de colaboración multi-agente (Antigravity + Claude Computer Use)
El único conflicto real (`10a9b4f` vs. `c710d9a`) ocurrió porque **dos agentes empujaron código a la rama `main` al mismo tiempo**. En v6.0 la frontera es tajante:
- **Antigravity (o agente de ingeniería):** dueño exclusivo del repositorio GitHub (`src/`, SEO/AEO, `sitemap.xml`, `contact.php`, `verify.sh`, merges a `main`).
- **Claude Computer Use (o agente de navegador autenticado):** dueño exclusivo de acciones en paneles externos con sesión humana (SiteGround backups, creación de cuenta FTP, Search Console, Google Tag Manager, respaldo en Google Drive).
- **Regla de coordinación:** si un segundo agente propone cambios de código, trabaja en una rama propia (`cu/*`) y abre Pull Request; nunca empuja directo a `main` en paralelo.

---

## 3. Premortem v6.0 (si el próximo proyecto fallara en 90 días, ¿por qué sería?)

| Riesgo futuro (Premortem) | Impacto | Probabilidad | Control preventivo integrado en v6.0 |
| :--- | :--- | :--- | :--- |
| **1. El token de `/admin/` expira a los 30 días** y el cliente cree que el CMS dejó de funcionar. | Alto | Alta | Priorizar Pages CMS (sin expiración manual) y configurar tokens de `/admin/` a 12 meses con recordatorio en calendario. |
| **2. `contact.php` cae en Spam o falla al usar correo externo (Workspace/Zoho)** por SPF/DKIM o enrutamiento local en SiteGround. | Crítico | Media | Incluir prueba real de entrega + chequeo de *Enrutamiento remoto* y SPF/DKIM en Gate 2, manteniendo botón directo de WhatsApp siempre visible. |
| **3. El cliente arranca sin logotipo, sin GTM/GA4 ni lista real de servicios** y el proyecto se rehace 2 veces. | Alto | Alta | **Gate 0 (Pre-Flight)** bloqueante en `index.html` v6.0: no se programa sin insumos base validados o marcados explícitamente como pendientes. |
| **4. Una actualización de PHP en SiteGround rompe subdominios heredados.** | Crítico | Media | Auditar siempre la versión actual de PHP y los subdominios antes de tocar nada; `contact.php` se mantiene 100% compatible con PHP 7.4+. |
| **5. Nuevos artículos del CMS rompen SEO (`title > 60`, canonical sin `/`) o meten clichés IA.** | Medio | Media | Normalizador automático `src/src/utils/seo.ts` en `BaseLayout` + verificación automática `verify.sh --audit-all`. |
| **6. Sobreingeniería: usar el proceso completo de 7 agentes para una landing sencilla.** | Medio | Alta | **3 Tallas de ejecución (S / M / L)** en `ORCHESTRATOR.md` v6.0 y `index.html` v6.0. |

---

## 4. Comparativa de eficiencia (v5.1 vs. v6.0 Lean)

| Dimensión | Proceso vivido (v3 -> v5.1) | Nuevo estándar (v6.0 Lean) | Ahorro estimado |
| :--- | :--- | :--- | :--- |
| **Gates y rondas de validación** | 4 Gates + 2 pasadas post-lanzamiento (6 ciclos) | **3 Gates Lean** (Gate 0 Pre-Flight -> Gate 1 Copy + Astro vivo -> Gate 2 Producción + QA + SEO) | **-50% rondas** |
| **Prototipo de diseño** | HTML vanilla desechable + reescritura completa en Astro | **Esqueleto real en Astro** desde Gate 1 (0 código tirado) | **-35% tokens** |
| **SEO/AEO y páginas de servicios** | Añadido después de lanzar | **Incluido de fábrica** (`sitemap.xml`, `robots.txt`, `seo.ts`, `llms.txt`, `/servicios/`) | **-100% retrabajo SEO** |
| **CMS en SiteGround** | `config.yml` (403) -> corrección manual -> re-sync | **`config.json` + `.pages.yml`** desde minuto 1 | **0 errores 403** |
| **Analítica y medición** | Pendiente al final | **GTM / GA4 / Pixel / Search Console** pedidos en el Paso 4 de `index.html` | **Medición desde día 1** |
| **Tiempo total de un proyecto nuevo** | Varios días con múltiples correcciones | **Talla S: 2-4 h · Talla M: 1 día · Talla L (migración): 1-2 días** | **~60% menos tiempo y tokens** |
