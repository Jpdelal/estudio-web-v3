# Plan de publicación en web y operación por Telegram / Slack (ChatOps)

Este plan resuelve dos objetivos en paralelo: 1) publicar **Management Gourmet** en producción con dominio propio (`www.managementgourmet.com`), y 2) permitirte chatear con tu **Estudio Digital Agéntico v4.0** desde **Telegram o Slack** (en computador o celular) para pedir nuevos artículos, cambios de página o nuevos proyectos con aprobaciones por Gates.

---

## Parte 1: Cómo publicar el sitio web en producción

El código en `/src/` compila un sitio 100% estático en `src/dist/` en menos de 3 segundos.

### Opción recomendada: Cloudflare Pages (o Vercel) conectado a GitHub
1. **Conectar repositorio:** en Cloudflare Pages (gratis con ancho de banda ilimitado) o Vercel, selecciona el repositorio `Jpdelal/estudio-web-v3`.
2. **Configuración de build (una sola vez):**
   - `Root directory`: `src`
   - `Build command`: `npm run build`
   - `Output directory`: `dist`
   - `Environment variable`: `PUBLIC_GTM_ID=GTM-XXXXXXX` (cuando actives Google Tag Manager)
3. **Conectar dominio `www.managementgourmet.com`:**
   - En tu DNS actual, apunta el registro `CNAME` de `www` al destino que te da Cloudflare Pages / Vercel (sin tocar registros `MX` para que tus correos corporativos `@managementgourmet.com` sigan funcionando intactos).
   - SSL (HTTPS) se emite y renueva automáticamente.
4. **Flujo diario:** cada cambio aprobado que llega a `main` en GitHub se publica automáticamente en producción en ~25 segundos; cada rama nueva o Pull Request genera una URL de vista previa privada para validar antes de salir en vivo.

*(Alternativa dentro del ecosistema Google: Firebase Hosting conectado al mismo repositorio de GitHub con `firebase-hosting-basics`).*

---

## Parte 2: Cómo chatear con este sistema desde Telegram o Slack

Para interactuar con tu equipo de 7 agentes desde el celular (Telegram) o con tu equipo de trabajo (Slack), la arquitectura limpia y económica funciona así:

```mermaid
flowchart LR
  U["Tu mensaje en Telegram o Slack"] --> W["Webhook seguro en Google Cloud Run (o n8n)"]
  W --> AUTH["Verifica tu User ID autorizado"]
  AUTH --> AGENT["Agente Gemini / Antigravity SDK\n(lee ORCHESTRATOR.md y /agents/ de GitHub)"]
  AGENT --> GH["Crea rama + Pull Request en GitHub\n(artículo nuevo, cambio o proyecto)"]
  GH --> PREV["Cloudflare Pages / Vercel\ngenera URL de vista previa"]
  PREV --> BOT["Bot responde en Telegram/Slack\ncon preview + botones [Aprobar] / [Ajustar]"]
  BOT -->|"Al pulsar Aprobar"| MERGE["Merge a main -> Publicado en 25s"]
```

### Qué podrás hacer directo desde Telegram o Slack
- **Publicar artículos en el blog:** envías una nota de voz o texto por Telegram (*"Escribe un artículo sobre cómo controlar mermas en hoteles basado en este caso..."*) -> el bot redacta con las reglas editoriales del estudio (cero guiones largos, voz cercana), crea el `.md` en `src/src/content/blog/`, abre Pull Request y te devuelve la URL de vista previa con botones **`[Publicar ahora]`** o **`[Editar]`**.
- **Actualizar secciones o servicios del sitio:** pides un cambio concreto (*"Agrega este nuevo caso de éxito en Proyectos"*) -> el bot aplica el cambio en una rama, corre `scripts/verify.sh` en GitHub Actions y te envía el enlace de prueba antes de publicar.
- **Arrancar proyectos nuevos del estudio:** mandas un brief por chat -> el agente genera **GATE 1** y **GATE 2** en una rama y te envía los enlaces para ir validando paso a paso desde el celular.

### Dos rutas de implementación (según qué tan rápido quieras arrancarlo)

| Ruta | Herramientas | Tiempo de montaje | Costo mensual estimado | Ideal para |
|---|---|---|---|---|
| **Ruta 1: Rápida (Low-code)** | **n8n** (cloud o VPS propio) + Bot oficial de Telegram (`@BotFather`) o Slack App + API de Gemini + API de GitHub | 1 a 2 días | `$0` a `$20 / mes` (solo consumo de API) | Validar flujo rápido para publicar artículos y cambios pequeños desde el celular |
| **Ruta 2: Escalable (Código propio Mentinno)** | **Google Cloud Run** (Node.js/Python) + **Google Antigravity SDK / Gemini API** + Bot de Telegram/Slack + **GitHub Actions** (`verify.sh`) | 3 a 5 días | `$0` a `$15 / mes` (Cloud Run cobra solo por uso, capa gratuita amplia) | Operar el estudio multiagente completo (7 agentes, Gates con botones, múltiples clientes y control de permisos por equipo) |

### Reglas de seguridad obligatorias para el bot
1. **Lista blanca estricta de usuarios:** el webhook solo procesa mensajes de tu `telegram_user_id` o de miembros autorizados de tu workspace de Slack.
2. **Nunca escribir directo a `main`:** el bot siempre abre una rama/Pull Request, ejecuta `scripts/verify.sh` automáticamente y espera tu clic en **`Aprobar`** antes de hacer merge a producción.
3. **Secretos fuera del repositorio:** tokens de Telegram/Slack, GitHub App y Gemini viven únicamente en Secret Manager (Cloud Run) o variables cifradas (n8n).

### Hoja de ruta recomendada en 3 fases
- **Fase 1 (Semana 1):** publicar el sitio actual en Cloudflare Pages / Vercel con `managementgourmet.com`, migrar los artículos de Divi a `src/src/content/blog/` con redirecciones 301 y conectar Pages CMS para edición visual inmediata.
- **Fase 2 (Semana 2):** activar el bot de Telegram (uso personal/directivo) o Slack (equipo Mentinno) conectado a GitHub para crear borradores de artículos y cambios con vista previa automática.
- **Fase 3 (Semana 3):** sumar botones interactivos de aprobación de **Gate 1 / Gate 2 / Gate 4** y soporte de notas de voz transcritas para dictar briefs y artículos desde el celular.
