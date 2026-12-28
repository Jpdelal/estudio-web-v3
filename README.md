# Mentinno Vértice v6.0 (Arquitectura Web Agéntica Lean)

Sistema multi-agente optimizado para diseñar, migrar, medir y publicar sitios web de alto impacto con **60% menos reprocesos y consumo de tokens**, listo para operar desde **GitHub**, **Antigravity**, **Claude / Claude Duet** o **ChatGPT / ChatGPT dots**.

## Enlaces principales (para tu landing page o repositorio de herramientas)

- **Centro de comando visual v6.0 Lean (en vivo):** https://jpdelal.github.io/estudio-web-v3/
- **Crear nuevo proyecto cliente en 1 clic (GitHub Template):** https://github.com/Jpdelal/estudio-web-v3/generate
- **Repositorio oficial en GitHub:** https://github.com/Jpdelal/estudio-web-v3
- **Orquestador maestro v6.0 Lean:** https://github.com/Jpdelal/estudio-web-v3/blob/main/ORCHESTRATOR.md
- **Los 7 agentes independientes:** https://github.com/Jpdelal/estudio-web-v3/tree/main/agents
- **Post-mortem, triangulaciones y premortem v6.0:** https://github.com/Jpdelal/estudio-web-v3/blob/main/deliverables/postmortem_premortem_v6.md
- **Infografía HD de arquitectura:** https://jpdelal.github.io/estudio-web-v3/deliverables/infografia_mentinno_vertice.png
- **Presentación ejecutiva PPTX (10 diapositivas):** https://jpdelal.github.io/estudio-web-v3/deliverables/Mentinno_Vertice_Producto.pptx
- **Caso real en producción:** https://www.managementgourmet.com/

## Qué cambia en v6.0 Lean

1. **3 Tallas de ejecución (S / M / L):** Landing express sin CMS (2 Gates), Corporativo + CMS + páginas de servicio (3 Gates), o Renovación/Migración WordPress + `301` + FTPS automático.
2. **Gate 0 (Pre-Flight obligatorio en `index.html`):** checklist interactivo de logotipo, servicios definitivos, correo/WhatsApp, hosting/PHP, **GTM / GA4 / Pixel / Search Console** y LOPDP antes de gastar tokens.
3. **Cero prototipos HTML desechables:** en Gate 1 se construye directamente sobre el esqueleto Astro real (`/src/`) reutilizando el 100% del código.
4. **SEO/AEO y CMS probados en producción desde el día 1:** `sitemap.xml.ts`, `robots.txt`, `llms.txt`, `seo.ts` (`100%` canónicas con `/`, títulos `<= 60`, descripciones `<= 155`), páginas `/servicios/[slug]/`, CMS en `config.json` (evita bloqueo `403` de `.yml` en SiteGround) + `.pages.yml`, `contact.php` compatible PHP 7.4+ y `verify.sh --audit-all`.
5. **Protocolo multi-agente sin choques:** Antigravity es dueño del código y `main` en GitHub; Claude Computer Use opera paneles externos (SiteGround, Search Console, Drive) o abre rama `cu/*`.
