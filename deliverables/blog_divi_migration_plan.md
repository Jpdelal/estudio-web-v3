# Plan de migración y gestión del Blog: de WordPress / Divi a Astro

Actualmente el blog de **Management Gourmet** corre sobre WordPress + Divi. El nuevo sitio en `/src/` ya deja operativo el sistema nativo de artículos (`src/src/content/blog/`, `/blog` y `/blog/[slug]`) con carga instantánea, SEO automático (`BlogPosting` JSON-LD) y cero plugins pesados.

## 1. Dos caminos recomendados para gestionar los artículos sin Divi

### Opción A (Recomendada): Markdown en GitHub + CMS Visual sin servidor (Pages CMS o Decap CMS)
- **Cómo funciona:** cada artículo es un archivo `.md` dentro de `src/src/content/blog/` (ya dejamos 3 artículos reales de ejemplo funcionando).
- **Cómo escribe el equipo (sin tocar código):** conectas **Pages CMS** (`pagescms.org`, gratuito sobre GitHub) o **Decap CMS** al repositorio `Jpdelal/estudio-web-v3`. Cualquier editor entra desde navegador o celular con su cuenta, escribe título, categoría, foto de portada y texto en un editor visual limpio y pulsa **Publicar**.
- **Publicación automática:** al guardar, el CMS crea un commit en GitHub y Cloudflare Pages / Vercel reconstruye el sitio en ~25 segundos.
- **Ventajas:** costo `$0` de servidor/base de datos, seguridad total (no hay WordPress que hackear ni actualizar), velocidad 95-100 en Lighthouse y compatible 100% con publicación automatizada desde Telegram o Slack.

### Opción B (Transición híbrida): Mantener WordPress solo como "Headless CMS"
- **Cómo funciona:** si tu equipo editorial ya está muy acostumbrado al editor de WordPress (Gutenberg, sin depender de los shortcodes de Divi), puedes dejar WordPress en un subdominio (`cms.managementgourmet.com`) y hacer que Astro lea los posts vía REST API (`/wp-json/wp/v2/posts`) al construir el sitio.
- **Cuándo elegirla:** solo si tienes decenas de editores que no quieren cambiar de panel. Implica mantener hosting y actualizaciones de WordPress.

## 2. Pasos exactos para migrar tus artículos actuales de Divi sin perder SEO

1. **Exportar desde WordPress:** en *Herramientas -> Exportar -> Entradas*, descarga el archivo XML de artículos actuales.
2. **Limpiar shortcodes de Divi (`[et_pb_section]`, `[et_pb_text]`):** ejecutar un script de conversión a Markdown limpio en `src/src/content/blog/` (conservando título, fecha original, slug exacto, imágenes descargadas a `src/public/images/blog/` y meta descripción).
3. **Conservar URLs y redirecciones 301:**
   - Si tus entradas actuales están en `/mi-articulo/`, podemos mantener exactamente el mismo slug o definir un archivo `src/public/_redirects` (Cloudflare Pages / Netlify) o `vercel.json` redirigiendo `301` cada URL antigua a `/blog/mi-articulo/`.
   - Resultado: conservas 100% de tu posicionamiento histórico en Google y ganas velocidad de carga inmediata.
