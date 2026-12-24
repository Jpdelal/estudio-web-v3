# Estudio Digital Agéntico v3.0 (Mentinno)

Paquete unificado todo-en-uno para arrancar, especificar, construir y auditar proyectos web con un equipo de 7 agentes en Antigravity.

## Estructura del proyecto

```text
/estudio-web-v3/
├── index.html                    # Centro de comando visual (Wizard + Upload Brief + Referencias)
├── ORCHESTRATOR.md               # Reglas maestras de los 7 agentes y Gates
├── agents/
│   ├── 01_creative_copy.md       # Dirección creativa y copy de conversión
│   ├── 02_ux_architecture.md     # Arquitectura UX y flujos hacia el KPI #1
│   ├── 03_design_system.md       # Sistema de diseño y design_tokens.json
│   ├── 04_frontend_engineering.md# Desarrollo frontend en /src/
│   ├── 05_motion_interaction.md  # Movimiento GPU-friendly y reduced motion
│   ├── 06_seo_analytics_compliance.md # SEO técnico, LOPDP Ecuador y Consent Mode v2
│   └── 07_qa_audit.md            # Auditoría QA, verify.sh y qa_report.md
├── context/
│   ├── 00_brief.md               # Brief del proyecto activo (generado desde index.html)
│   ├── 01_brand_dna.md           # ADN de marca por defecto (Mentinno)
│   └── references/               # Capturas, PDFs o guías de referencia
├── deliverables/
│   └── design_tokens.json        # Tokens de color, tipografía y motion
├── scripts/
│   └── verify.sh                 # Script de auditoría y build base
└── src/                          # Código fuente generado en Etapas 2 y 3
```

## Flujo de uso en 4 pasos

1. Abre `index.html` en tu navegador (o desde GitHub Pages en computador o celular).
2. Elige cómo arrancar: asistente de preguntas guiadas, carga de un brief existente (`.md`, `.txt`, `.json`) o referencias visuales.
3. Descarga `00_brief.md` en `context/` y `design_tokens.json` en `deliverables/`.
4. Copia el **Prompt maestro** generado en el paso 4 y pégalo en Antigravity para ejecutar las Etapas 1 a 4 con sus Gates de control.

## Verificación local

```bash
bash scripts/verify.sh
```
