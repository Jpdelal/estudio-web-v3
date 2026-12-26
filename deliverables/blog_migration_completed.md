# Reporte de migración completa del blog de Management Gourmet

- **Origen escaneado:** `https://www.managementgourmet.com/wp-json/wp/v2/`
- **Artículos históricos migrados desde WordPress:** 87
- **Artículos editoriales nuevos (2026):** 3
- **Total de artículos publicados en el nuevo sitio:** **90**
- **Portadas optimizadas localmente (`src/public/images/blog/`):** 81
- **Redirecciones `301` activas en `src/public/.htaccess`:** 10 páginas corporativas + 87 artículos históricos
- **Limpieza aplicada:** eliminación de etiquetas lazy-load obsoletas de WordPress, reescritura de enlaces internos al nuevo formato `/blog/<slug>/`, reemplazo de guiones largos (M dashes) y validación estricta del esquema Astro Content Collections.

## Edición futura mediante CMS
1. **Desde cualquier navegador en 1 clic:** abrir `https://app.pagescms.org`, iniciar sesión con GitHub (`Jpdelal`) y seleccionar `Jpdelal/estudio-web-v3` (configurado vía `.pages.yml`).
2. **Desde el propio sitio web:** abrir `https://www.managementgourmet.com/admin/` (Sveltia CMS configurado en `src/public/admin/config.yml`).
