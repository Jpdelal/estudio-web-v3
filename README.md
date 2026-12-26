# Estudio Digital Agéntico v5.0 | Mentinno

Sistema multi-agente de diseño, desarrollo, CMS y auditoría visual para construir sitios web modernos de alto impacto (sin estética genérica de plantilla IA), listo para operar desde **GitHub**, **Antigravity**, **Claude / Claude Duet** o **ChatGPT / ChatGPT dots**.

## Enlaces rápidos (listos para tu landing page o directorio de herramientas)

- **Centro de comando visual v5.0 (en vivo):** https://jpdelal.github.io/estudio-web-v3/
- **Repositorio oficial en GitHub:** https://github.com/Jpdelal/estudio-web-v3
- **Crear nuevo proyecto cliente en 1 clic (Plantilla GitHub):** https://github.com/Jpdelal/estudio-web-v3/generate
- **Orquestador maestro (Markdown directo):** https://github.com/Jpdelal/estudio-web-v3/blob/main/ORCHESTRATOR.md
- **Catálogo de los 7 agentes independientes:** https://github.com/Jpdelal/estudio-web-v3/tree/main/agents
- **Caso de producción en vivo (Management Gourmet + Blog + CMS):** https://jpdelal.github.io/estudio-web-v3/sitio/
- **Editor visual CMS en 1 clic (Pages CMS):** https://app.pagescms.org (conectar a este repositorio)

## Qué incluye esta versión final (v5.0)

1. **Panel generador visual (`index.html`):** permite iniciar con preguntas guiadas, subiendo un brief o auditando un sitio actual; elegir **Con CMS o Sin CMS**; activar el **Orquestador completo (7 agentes + 4 Gates)** o **agentes independientes**; configurar correo directo (`contact.php`), WhatsApp, hosting destino (SiteGround, Cloudflare Pages, GitHub Pages, Vercel) y descargar `00_brief.md`, `design_tokens.json`, `.pages.yml` y el Prompt Maestro.
2. **7 agentes especialistas portables (`agents/`):**
   - `01_creative_copy.md`: benchmark de competidores, narrativa en 3 actos y copy humano sin tecnicismos.
   - `02_ux_architecture.md`: arquitectura de capítulos, CMS y flujos de conversión.
   - `03_design_system.md`: kit de marca desde logotipo real, tokens bespoke y prototipo Gate 2.
   - `04_frontend_engineering.md`: desarrollo en `/src/`, CMS (`/admin/` + `.pages.yml`), `contact.php` + WhatsApp y empaquetado `.zip` para SiteGround.
   - `05_motion_interaction.md`: scrollytelling (Lenis + GSAP + CSS Scroll-Driven) y artefactos interactivos.
   - `06_seo_analytics_compliance.md`: SEO técnico, JSON-LD, redirecciones `301`, LOPDP Ecuador y Consent Mode v2.
   - `07_qa_audit.md`: QA visual real en navegador (`1440×900` y `390×844`) y rúbrica Anti-Slop (`>= 85/100`).
3. **Verificador automático (`scripts/verify.sh`):** valida estructura, tokens JSON, ausencia de guiones largos (M dashes), ausencia de Lorem ipsum, presencia de activos visuales reales, scroll interactivo y build limpio.

## Cómo reutilizarlo en 3 pasos para cualquier nuevo cliente

1. Haz clic en **Usar esta plantilla** (`https://github.com/Jpdelal/estudio-web-v3/generate`) para crear un repositorio nuevo limpio para tu cliente.
2. Abre el generador visual (`https://jpdelal.github.io/estudio-web-v3/`), responde los 4 pasos y descarga `00_brief.md`, `design_tokens.json` (y `.pages.yml` si activaste CMS).
3. Copia el **Prompt Maestro** y pégalo en **Antigravity**, **Claude / Claude Duet** (con conector GitHub) o **ChatGPT**.
