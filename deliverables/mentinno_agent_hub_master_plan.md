# Plan maestro: ecosistema de agentes Mentinno (Telegram, Make, Zoho One, Claude Duet y ChatGPT dots)

Este documento define cómo unir en un solo sistema operativo todos tus agentes y proyectos actuales (Estudio Web v4.0, Clarity de informes search/trends/publicidad, ofertas comerciales Mentinno, creador de materiales y talleres de clases) sin duplicar instrucciones ni perder el control entre plataformas.

---

## 1. Dónde vive hoy tu Estudio Web y cómo se vuelve a usar

El sistema que construimos no queda atrapado en este chat: **ya vive versionado en tu repositorio de GitHub** `https://github.com/Jpdelal/estudio-web-v3`.

| Componente | Ubicación exacta en GitHub | Para qué sirve |
| :--- | :--- | :--- |
| **Panel visual de pedidos (v4.0)** | `https://jpdelal.github.io/estudio-web-v3/` (`index.html`) | Llenas o subes el brief de un nuevo cliente y obtienes `00_brief.md`, `design_tokens.json` y el Prompt Maestro. |
| **Cerebro de orquestación** | `ORCHESTRATOR.md` | Define las 4 etapas, los 4 Gates visuales obligatorios y las reglas Anti-Slop. |
| **Los 7 agentes especialistas** | `agents/01_creative_copy.md` a `agents/07_qa_audit.md` | Roles portables en Markdown puro (funcionan en Antigravity, Claude, ChatGPT y Make). |
| **Verificador automático** | `scripts/verify.sh` | Audita build, medios reales, scroll interactivo, JSON y redacción antes de aprobar. |
| **Proyecto actual (Management Gourmet)** | `src/` y vista en vivo en `/sitio/` | Código Astro + Tailwind + GSAP + Blog listo para producción. |

### Cómo volver a usarlo para cualquier nuevo cliente (en 3 pasos)
1. Abre tu panel en vivo: `https://jpdelal.github.io/estudio-web-v3/`.
2. Sube el brief del nuevo cliente (o responde el asistente guiado) y descarga `00_brief.md` y `design_tokens.json`.
3. Crea una copia/rama del repositorio (o una nueva carpeta de cliente) y ejecuta el Prompt Maestro en **Antigravity**, **Claude** o **ChatGPT**.

> **Recomendación de orden:** convierte `Jpdelal/estudio-web-v3` en **Template Repository** en GitHub (Settings -> Template repository). Así, cada vez que llegue un nuevo cliente, haces clic en **"Use this template"** y nace un repositorio limpio con los 7 agentes, `ORCHESTRATOR.md` y `verify.sh` listos en 5 segundos.

---

## 2. Telegram + Make + Zoho One vs. Claude Duet / ChatGPT dots

No tienes que elegir uno u otro a ciegas: cada herramienta brilla en una capa distinta.

| Capa | Herramienta ideal (con lo que ya pagas) | Qué hace mejor | Qué NO conviene forzarle |
| :--- | :--- | :--- | :--- |
| **1. Fuente única de verdad (Memoria y Prompts)** | **GitHub (`mentinno-agent-os`) + Zoho WorkDrive / Drive** | Guarda las instrucciones maestras (`ORCHESTRATOR.md`, skills de ofertas, talleres, Clarity, web) en un solo lugar versionado. | No es una interfaz de chat. |
| **2. Datos de negocio y clientes** | **Zoho One + Zoho MCP** (CRM, Projects, Books, Analytics, Mail, Cliq) | Centraliza clientes, propuestas, tareas y métricas; gracias a **Zoho MCP**, cualquier agente (Claude, ChatGPT, Make) puede leer y crear registros reales en Zoho. | No es un motor de programación web. |
| **3. Bot de control rápido y flujos repetitivos** | **Telegram + Make** (ya lo pagas) | Ideal para disparar acciones estructuradas desde el celular con comandos y botones (`/oferta`, `/clarity`, `/blog`, `/web`, `/taller`), encadenar APIs, guardar resultados en Zoho CRM/Projects y avisar a tu equipo. | No sirve bien para programación larga multi-archivo con QA visual. |
| **4. Asistente proactivo y trabajo profundo conversacional** | **Claude Duet** (y Proyectos de Claude) / **ChatGPT dots** | Tienen su propia computadora en la nube, memoria persistente, leen tus proyectos/skills y se conectan por **MCP** a GitHub y Zoho. Te escriben primero cuando terminan borradores, propuestas o investigaciones largas. | No reemplazan un router estructurado de equipo con logs y botones para varios colaboradores. |
| **5. Ejecución pesada de código y QA visual en navegador** | **Antigravity** (conectado a tu GitHub) | Compila sitios completos, genera imágenes, prueba desktop y móvil en navegador real y publica en GitHub Pages / Cloudflare. | No es un bot de mensajería para uso rápido en movimiento. |

### Veredicto práctico para Mentinno
- **Si quieres operar tú solo desde el celular con mínima fricción técnica:** usa **Claude Duet** (conectado a tu GitHub + Zoho MCP + tus Proyectos de Claude) como copiloto proactivo principal, y apoya las automatizaciones repetitivas (Clarity semanal, leads del sitio web, creación automática de carpetas y tareas) en **Make + Zoho One**.
- **Si quieres un centro de mando unificado en Telegram para ti y tu equipo** que dispare TODOS tus agentes (Ofertas, Clarity, Clases/Talleres, Web) con menú de botones y trazabilidad en Zoho: arma el **Router de Agentes en Make + Telegram** leyendo las instrucciones maestras desde GitHub.

---

## 3. Arquitectura unificada del Hub de Agentes Mentinno

```mermaid
flowchart TD
    User["Juan Pablo / Equipo en Telegram o Claude Duet"] --> Router["Orquestador (Make + Bot Telegram) o Claude Duet"]
    Repo["GitHub: mentinno-agent-os (Skills, Prompts y Agents .md)"] --> Router
    ZohoMCP["Zoho One + Zoho MCP (CRM, Projects, WorkDrive, Cliq)"] <--> Router

    Router --> A1["Agente Web (Estudio Web v4.0 + GitHub PRs)"]
    Router --> A2["Agente Clarity (Search, Trends, Ads Reports)"]
    Router --> A3["Agente Comercial (Ofertas Mentinno + Zoho CRM)"]
    Router --> A4["Agente Académico (Materiales y Talleres de Clases)"]

    A1 --> Preview["Vista previa + Gate de aprobación en Telegram"]
    A2 --> Docs["Informe PDF/Doc en Zoho WorkDrive / Drive"]
    A3 --> CRM["Propuesta + Deal actualizado en Zoho CRM"]
    A4 --> Class["Guía, slides y ejercicios en WorkDrive / Drive"]
```

### Cómo estructurar el repositorio maestro `mentinno-agent-os` en GitHub
En lugar de tener prompts dispersos en distintos chats de Claude, ChatGPT y carpetas locales, centraliza el conocimiento en un solo repositorio privado:

```text
mentinno-agent-os/
├── README.md                     # Catálogo de todos los agentes y comandos
├── shared/
│   ├── mentinno_brand_dna.md     # Identidad, tono humano y reglas (sin M dashes)
│   └── client_profiles/          # Fichas de clientes activos
├── agents/
│   ├── estudio-web/              # Enlazado a estudio-web-v3 (7 agentes + ORCHESTRATOR)
│   ├── clarity-reports/          # Plantillas y reglas de informes Search, Trends y Ads
│   ├── ofertas-comerciales/      # Estructura de propuestas Mentinno, tarifas y casos
│   └── academia-talleres/        # Metodología de clases, sílabos, dinámicas y slides
└── workflows/
    └── make_telegram_router.json # Blueprint del router en Make
```

---

## 4. Cómo conectar el Estudio Web (y tus demás sistemas) a Claude, Claude Duet y ChatGPT / dots

### Opción 1: Conectarlo a Claude y Claude Duet (la más directa porque ya usas Proyectos de Claude)
1. **Conecta GitHub en Claude:** en *Configuración -> Conectores*, activa el conector oficial de **GitHub** apuntando a `Jpdelal/estudio-web-v3` (y a futuro `mentinno-agent-os`).
2. **Conecta Zoho MCP en Claude:** entra a `https://www.zoho.com/mcp/`, crea un servidor MCP con las herramientas de Zoho One que uses (CRM, Projects, Mail, Analytics), copia la URL del MCP y agrégala en *Claude -> Conectores*.
3. **Crea un Proyecto (o Skill) "Estudio Web v4.0" en Claude:**
   - Pega `ORCHESTRATOR.md` en las instrucciones del proyecto.
   - Adjunta los 7 archivos de `agents/` (o deja que los lea directo del conector de GitHub).
4. **Uso automático en Claude Duet:** como Claude Duet hereda la memoria, skills y conectores de tu cuenta de Claude, desde la app móvil de Claude Duet podrás escribirle:
   - *"Usa el Estudio Web v4.0 con el brief del cliente X que está en Zoho CRM y prepárame el Gate 1"*
   - *"Saca el informe de Clarity de este mes para cliente Y y déjalo en Zoho WorkDrive"*
   - *"Prepara una oferta comercial Mentinno para este prospecto de Zoho CRM"*

### Opción 2: Conectarlo a ChatGPT y ChatGPT dots
1. Crea un **Proyecto** o **GPT personalizado** llamado **Estudio Web Mentinno v4.0**.
2. Sube `ORCHESTRATOR.md` y los 7 archivos `.md` de `agents/` a la base de conocimiento del proyecto/GPT.
3. Si usas **ChatGPT dots**, conecta GitHub (y Zoho vía conector/MCP) en la configuración de tu dot y asígnale la instrucción base de consultar siempre el repositorio `mentinno-agent-os` antes de producir entregables.

### Opción 3: Conectarlo a Telegram usando Make (ya pagado) y Zoho One
1. **Crea tu bot en Telegram (2 minutos):**
   - Escribe a `@BotFather` -> `/newbot` -> ponle nombre (ej. `Mentinno Ops Bot`) y guarda el **Bot Token**.
   - Obtén tu `chat_id` personal (para que **solo tú y los IDs autorizados de tu equipo** puedan usarlo).
2. **Crea 1 escenario "Router Maestro" en Make:**
   - **Módulo 1 (Trigger):** `Telegram Bot -> Watch Updates` (escucha mensajes de texto, audios o botones).
   - **Módulo 2 (Seguridad):** Filtro `chat_id IN [lista blanca de Mentinno]`.
   - **Módulo 3 (Si es nota de voz):** `OpenAI Whisper` transcribe tu audio de Telegram a texto (comodísimo cuando vas en auto o saliendo de una reunión).
   - **Módulo 4 (Clasificador / Router):** un nodo de Claude/OpenAI API decide qué sistema activar (`WEB`, `CLARITY`, `OFERTA`, `TALLER`, `ZOHO`) o reconoce comandos directos (`/web`, `/oferta`, `/clarity`, `/taller`).
   - **Módulo 5 (Sub-escenarios en Make):**
     - **Ruta `/oferta`:** lee ficha del cliente en **Zoho CRM**, lee plantilla desde **GitHub**, genera propuesta con Claude API, guarda borrador en **Zoho WorkDrive** y te devuelve link + botón en Telegram.
     - **Ruta `/clarity`:** toma datos/CSV/URLs del cliente, corre el prompt de análisis Search/Trends/Ads y entrega resumen ejecutivo + informe en WorkDrive/Zoho Cliq.
     - **Ruta `/taller`:** usa tus reglas pedagógicas desde GitHub para generar guion, ejercicios y estructura de láminas.
     - **Ruta `/web`:** crea un Issue o rama en `Jpdelal/estudio-web-v3` (o crea un nuevo artículo en `src/src/content/blog/`) y te envía el link de vista previa con botones **Aprobar / Ajustar**.
   - **Alternativa interna sin Telegram:** si tu equipo ya vive en **Zoho One**, puedes replicar este mismo bot dentro de **Zoho Cliq** conectado a **Zoho Flow** o **Make**, manteniendo toda la conversación dentro del entorno corporativo de Mentinno.

---

## 5. Hoja de ruta recomendada (3 pasos sin abrumarse)

1. **Semana 1 (Publicación + orden base):**
   - Ejecutar el prompt de Claude Computer Use en SiteGround para respaldar y exportar WordPress/Divi.
   - Publicar `www.managementgourmet.com` en **Cloudflare Pages** (o SiteGround con SFTP automático) + activar **Pages CMS** para el blog.
   - Marcar `Jpdelal/estudio-web-v3` como **Template Repository** en GitHub.
2. **Semana 2 (Cerebro único + Claude Duet / Zoho MCP):**
   - Crear el repo privado `mentinno-agent-os` subiendo tus prompts actuales de Ofertas, Clarity y Talleres junto al Estudio Web.
   - Activar **Zoho MCP** + **GitHub** en tu cuenta de Claude / Claude Duet para que puedas operar todo desde el celular sin programar infraestructura.
3. **Semana 3 (Bot de Telegram en Make para equipo y notas de voz):**
   - Crear el bot en `@BotFather` y montar el Router Maestro en Make con 4 rutas (`/oferta`, `/clarity`, `/taller`, `/web`) + filtro de usuarios autorizados + registro automático en Zoho CRM / Zoho Projects.
