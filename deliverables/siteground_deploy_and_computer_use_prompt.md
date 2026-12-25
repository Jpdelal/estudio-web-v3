# Plan de publicación en SiteGround y prompt para Claude Computer Use

**Dominio objetivo:** `https://www.managementgourmet.com`  
**Proveedor actual:** SiteGround (WordPress + Divi + correos corporativos)  
**Repositorio fuente:** `https://github.com/Jpdelal/estudio-web-v3` (carpeta de aplicación: `src/`)

---

## 1. Tres escenarios para publicar (elige el que mejor calce con tu operación)

El nuevo sitio de Management Gourmet compilado con Astro genera archivos 100% estáticos (HTML, CSS, JS e imágenes) dentro de `src/dist/`. Eso te da libertad total para elegir entre tres caminos:

| Criterio | Escenario A (Recomendado): Cloudflare Pages + DNS en SiteGround | Escenario B: 100% en SiteGround con despliegue automático | Escenario C: Subida manual por FTP a SiteGround |
| :--- | :--- | :--- | :--- |
| **Dónde vive el dominio y el correo** | Siguen en SiteGround (no se tocan registros MX). | Siguen en SiteGround. | Siguen en SiteGround. |
| **Cómo se publica cada cambio** | Automático en ~30 segundos al guardar en GitHub o en el CMS. | Automático en ~60 segundos vía GitHub Action hacia SFTP de SiteGround. | Manual: compilar `src/dist/` y subir por FTP/File Manager. |
| **Cómo funciona el CMS del blog** | **Pages CMS** (gratis, visual en el navegador). Escribes un artículo, guardas y en 30 s sale en vivo. | **Pages CMS** igual: guarda el `.md` en GitHub y la Action sube el HTML nuevo a SiteGround. | Incómodo: requiere compilar y volver a subir por FTP cada vez. |
| **Velocidad y seguridad** | CDN global (Cloudflare) + SSL gratis + vistas previas por rama. | Velocidad de tu plan SiteGround + `.htaccess` optimizado. | Igual a Escenario B, pero con riesgo de error humano en FTP. |
| **Sitio viejo (WordPress/Divi)** | Queda intacto como respaldo en SiteGround (incluso consultable en `archivo.managementgourmet.com`). | Se respalda en Site Tools y se mueve a una subcarpeta de archivo antes de vaciar `public_html/`. | Se respalda en Site Tools y se reemplaza `public_html/` manualmente. |

### Cómo funciona el CMS sin WordPress (Escenarios A y B)
1. Entras a **Pages CMS** (`https://app.pagescms.org`) con tu cuenta de GitHub (`Jpdelal`).
2. Seleccionas el repositorio `Jpdelal/estudio-web-v3` y la carpeta de artículos `src/src/content/blog/`.
3. Ves una interfaz limpia tipo editor de blog: título, categoría, fecha, imagen de portada y cuerpo del artículo (sin shortcodes de Divi ni actualizaciones rotas de plugins).
4. Al hacer clic en **Guardar**, Pages CMS crea un commit en GitHub y:
   - En **Escenario A**, Cloudflare Pages recompila y publica en ~30 segundos.
   - En **Escenario B**, una GitHub Action compila Astro y sube por SFTP los archivos actualizados a `public_html/` en SiteGround automáticamente.

### Nota clave sobre el formulario de diagnóstico
El sitio es estático, así que el formulario de diagnóstico en `DiagnosticForm.astro` debe apuntar a un receptor sin servidor PHP de WordPress. Tienes dos opciones listas en minutos con tus herramientas actuales:
- **Zoho CRM Webform / Zoho Flow Webhook** (incluido en tu Zoho One): el lead entra directo a tu CRM y dispara alerta en Zoho Cliq o Telegram.
- **Webhook de Make** (ya pagado): recibe el formulario, guarda en Zoho CRM y te avisa por Telegram o correo.

---

## 2. Prompt maestro listo para copiar y pegar en Claude Computer Use

Usa este prompt en una sesión de **Claude Computer Use** donde ya hayas iniciado sesión manualmente en tu navegador en **SiteGround** y **WordPress** (nunca pegues contraseñas dentro del prompt).

```text
Actúa como ingeniero de migración web y operaciones. Tu objetivo es preparar la migración segura del sitio actual https://www.managementgourmet.com alojado en SiteGround (WordPress + Divi) hacia un nuevo sitio estático en Astro, SIN tumbar la web actual y SIN tocar el correo electrónico.

REGLAS DE SEGURIDAD OBLIGATORIAS:
1. PROHIBIDO borrar archivos de public_html, eliminar bases de datos, desactivar SSL o modificar registros MX/TXT/SPF/DKIM de correo electrónico.
2. Antes de hacer cualquier cambio en DNS o en public_html, DETENTE y pídeme confirmación explícita en pantalla.
3. Si aparece un inicio de sesión, 2FA o CAPTCHA, detente y avísame para que yo lo complete.
4. Guarda todo lo que descargues o generes dentro de una carpeta local ordenada: ~/Desktop/migracion_management_gourmet/

FASE 1: RESPALDO COMPLETO EN SITEGROUND (SITE TOOLS)
1. Abre la pestaña de SiteGround -> Site Tools del sitio managementgourmet.com.
2. Ve a Seguridad -> Copias de seguridad (Backups) y crea una copia manual etiquetada: "pre-migracion-astro-2026".
3. Ve a Dominio -> Editor de zona DNS:
   - Captura una pantalla completa de todos los registros existentes (especialmente A, CNAME, MX, TXT/SPF/DKIM).
   - Exporta o copia en un archivo ~/Desktop/migracion_management_gourmet/dns_actuales.txt el listado exacto de cada registro.
4. Verifica y anota en ~/Desktop/migracion_management_gourmet/siteground_info.txt (SIN guardar contraseñas en texto claro):
   - Ruta exacta del documento raíz (ej. public_html).
   - Si el sitio tiene subdominios activos o cuentas de correo en SiteGround.

FASE 2: EXPORTACIÓN DE CONTENIDO Y SEO DESDE WORDPRESS (DIVI)
1. Abre el panel de WordPress (https://www.managementgourmet.com/wp-admin/).
2. Ve a Herramientas -> Exportar:
   - Selecciona "Todo el contenido" y descarga el archivo XML completo en ~/Desktop/migracion_management_gourmet/wp_export_completo.xml.
   - Si falla por tamaño, haz exportaciones separadas de "Entradas" (wp_entradas.xml) y "Páginas" (wp_paginas.xml).
3. Abre los sitemaps públicos del sitio (prueba /sitemap_index.xml, /wp-sitemap.xml o el sitemap de Yoast/RankMath):
   - Extrae TODAS las URLs publicadas actuales (entradas del blog, páginas de servicios, categorías) y guárdalas en ~/Desktop/migracion_management_gourmet/urls_actuales.txt para construir las redirecciones 301.
4. En el Administrador de archivos de SiteGround (Site -> Gestor de archivos) o desde la biblioteca de medios:
   - Comprime únicamente las carpetas de imágenes recientes usadas en artículos del blog dentro de wp-content/uploads/ (o descarga el archivo comprimido de uploads si pesa menos de 500 MB) en ~/Desktop/migracion_management_gourmet/wp_uploads.zip.
5. Revisa si hay formularios activos (Contact Form 7, Divi Contact Form, WPForms o Zoho) y anota a qué correo o CRM envían hoy los leads en ~/Desktop/migracion_management_gourmet/formularios_actuales.txt.

FASE 3: PREPARACIÓN SEGÚN EL ESCENARIO ELEGIDO (SIN APLICAR CORTE EN VIVO)
Pregúntame cuál escenario quiero activar antes de continuar:
- Si elijo ESCENARIO A (Cloudflare Pages + DNS en SiteGround):
  * No borres WordPress todavía.
  * Abre Cloudflare Pages, prepárame la conexión con el repositorio GitHub Jpdelal/estudio-web-v3 (Root directory: src, Build command: npm run build, Output directory: dist).
  * Muéstrame los 2 registros DNS exactos (CNAME/A) que habría que actualizar en SiteGround, verificando que los registros MX de correo queden intactos, y DETENTE para mi aprobación antes de guardar cambios en DNS.
- Si elijo ESCENARIO B (Publicar en SiteGround con despliegue automático SFTP o subida manual):
  * Crea en SiteGround -> Desarrolladores -> Claves SSH o Cuentas FTP una credencial dedicada para despliegue (o indícame los datos de host/puerto/usuario).
  * Crea una carpeta de respaldo /public_html_backup_wp/ (sin borrar nada todavía) y DETENTE para mi confirmación antes de mover archivos o subir la carpeta dist/ del nuevo sitio.

ENTREGABLE FINAL DE TU SESIÓN:
Al terminar las Fases 1 y 2, preséntame un resumen corto confirmando:
1. Estado del backup manual en SiteGround.
2. Cantidad de entradas del blog y páginas exportadas en el XML.
3. Cantidad de URLs capturadas en urls_actuales.txt.
4. Ubicación de los archivos listos en ~/Desktop/migracion_management_gourmet/ para subirlos a Antigravity y migrar automáticamente todos los artículos de Divi a Markdown limpio.
```

---

## 3. Qué haces después con los archivos que descargue Claude Computer Use

1. Súbeme aquí (en este chat o en el repo) el archivo `wp_export_completo.xml` y `urls_actuales.txt`.
2. Yo ejecuto el script de limpieza de shortcodes de Divi (`[et_pb_*]`), convierto automáticamente todos tus artículos reales al blog en Astro (`src/src/content/blog/`) y genero las redirecciones `301` exactas en `src/public/.htaccess` (o `_redirects` para Cloudflare Pages).
3. Compilamos la versión final con tus artículos reales y hacemos el pase a vivo en menos de 10 minutos, con cero pérdida de SEO y cero caída de correo.
