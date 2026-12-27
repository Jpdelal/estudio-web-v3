#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

AUDIT_SITE=false
if [[ "${1:-}" == "--audit-site" ]]; then
  AUDIT_SITE=true
fi

ERRORS=0
WARNINGS=0

pass() { printf '[OK]   %s\n' "$1"; }
warn() { printf '[WARN] %s\n' "$1"; WARNINGS=$((WARNINGS + 1)); }
fail() { printf '[FAIL] %s\n' "$1"; ERRORS=$((ERRORS + 1)); }

echo "=== Verificación Estudio Digital Agéntico v4.0 ==="

# 1. Estructura base requerida
REQUIRED_FILES=(
  "index.html"
  "ORCHESTRATOR.md"
  "agents/01_creative_copy.md"
  "agents/02_ux_architecture.md"
  "agents/03_design_system.md"
  "agents/04_frontend_engineering.md"
  "agents/05_motion_interaction.md"
  "agents/06_seo_analytics_compliance.md"
  "agents/07_qa_audit.md"
  "context/00_brief.md"
  "context/01_brand_dna.md"
  "context/references/innovacion_ec_benchmark.md"
  "deliverables/design_tokens.json"
  "scripts/verify.sh"
)

for f in "${REQUIRED_FILES[@]}"; do
  if [[ -f "$f" ]]; then
    pass "Existe $f"
  else
    fail "Falta archivo requerido: $f"
  fi
done

for d in "context/references" "src"; do
  if [[ -d "$d" ]]; then
    pass "Existe directorio $d/"
  else
    fail "Falta directorio requerido: $d/"
  fi
done

# 2. Validación estricta de deliverables/design_tokens.json
if command -v python3 >/dev/null 2>&1; then
  if python3 -c "
import json
with open('deliverables/design_tokens.json', encoding='utf-8') as fh:
    data = json.load(fh)
for key in ('meta', 'palette', 'typography', 'motion'):
    assert key in data, f'Falta clave {key}'
" 2>/dev/null; then
    pass "deliverables/design_tokens.json es JSON válido con secciones obligatorias"
  else
    fail "deliverables/design_tokens.json es inválido o incompleto"
  fi
elif command -v jq >/dev/null 2>&1; then
  if jq -e '.meta and .palette and .typography and .motion' deliverables/design_tokens.json >/dev/null 2>&1; then
    pass "deliverables/design_tokens.json es JSON válido con secciones obligatorias"
  else
    fail "deliverables/design_tokens.json es inválido o incompleto"
  fi
else
  warn "No se encontró python3 ni jq para validar design_tokens.json"
fi

# 3. Reglas editoriales: sin guiones largos (M dashes) ni Lorem ipsum
SCAN_TARGETS=("index.html" "ORCHESTRATOR.md" "agents" "context" "deliverables" "src")
EM_DASH=$'\xe2\x80\x94'

if grep -rnI --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro "$EM_DASH" "${SCAN_TARGETS[@]}" >/dev/null 2>&1; then
  fail "Se detectaron guiones largos (M dashes) en archivos del proyecto:"
  grep -rnI --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro "$EM_DASH" "${SCAN_TARGETS[@]}" || true
else
  pass "Sin guiones largos (M dashes) detectados"
fi

if grep -rniI --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro \
  --exclude="ORCHESTRATOR.md" --exclude="01_creative_copy.md" --exclude="04_frontend_engineering.md" \
  --exclude="07_qa_audit.md" --exclude="01_brand_dna.md" --exclude="index.html" --exclude="README.md" \
  --exclude="qa_report.md" \
  "lorem ipsum" "${SCAN_TARGETS[@]}" >/dev/null 2>&1; then
  fail "Se detectó texto de relleno 'Lorem ipsum' en entregables o código fuente:"
  grep -rniI --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro \
    --exclude="ORCHESTRATOR.md" --exclude="01_creative_copy.md" --exclude="04_frontend_engineering.md" \
    --exclude="07_qa_audit.md" --exclude="01_brand_dna.md" --exclude="index.html" --exclude="README.md" \
    --exclude="qa_report.md" \
    "lorem ipsum" "${SCAN_TARGETS[@]}" || true
else
  pass "Sin texto de relleno (Lorem ipsum) en entregables ni en src/"
fi

# 3b. Detector automático de muletillas robóticas de IA en el sitio visible (src/)
AI_CLICHE_PATTERN="en 3 actos|Acto 1|Acto 2|Acto 3|sin rodeos|en un cajón|primera conversación|siguiente nivel|ecosistema integral|transformar radicalmente|se escapa en silencio|No somos un curso|No entregamos informes"
if [ -d "src/src" ]; then
  if grep -rnEI --exclude-dir=blog "$AI_CLICHE_PATTERN" src/src >/dev/null 2>&1; then
    fail "Se detectaron muletillas robóticas o clichés de IA en textos visibles de src/src/:"
    grep -rnEI --exclude-dir=blog "$AI_CLICHE_PATTERN" src/src || true
  else
    pass "Sin muletillas robóticas de IA ni etiquetas narrativas expuestas en src/src/"
  fi
fi

# 4. Auditoría de activos visuales reales, pruebas por etapas y build en /src/
if [[ -f "src/package.json" ]]; then
  echo "--- Detectado src/package.json: auditando medios, scroll y build ---"

  MEDIA_COUNT=$({ find src/public src/src/assets -type f \( -iname "*.webp" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.avif" -o -iname "*.mp4" \) 2>/dev/null || true; } | wc -l | tr -d ' ')
  if [[ "$MEDIA_COUNT" -gt 0 ]]; then
    pass "Activos visuales reales detectados en src/: $MEDIA_COUNT archivo(s)"
  else
    if [[ "$AUDIT_SITE" == "true" ]]; then
      fail "El sitio en src/ no contiene imágenes ni videos reales en src/public/ o src/src/assets/ (prohibido en v4.0)"
    else
      warn "El sitio en src/ aún no contiene imágenes/videos reales en src/public/ o src/src/assets/ (requerido para aprobar GATE 3/4 v4.0)"
    fi
  fi

  if grep -rni --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.astro \
    -E "animation-timeline|ScrollTrigger|lenis|view-timeline|scroll-timeline" src/ >/dev/null 2>&1; then
    pass "Se detectaron primitivas de scroll interactivo / scrollytelling en src/"
  else
    if [[ "$AUDIT_SITE" == "true" ]]; then
      fail "No se detectaron animaciones ligadas al scroll (Lenis, ScrollTrigger o animation-timeline) en src/"
    else
      warn "No se detectaron primitivas de scrollytelling en src/"
    fi
  fi

  if [[ -d "deliverables/proofs" ]] && [[ -n "$(ls -A deliverables/proofs 2>/dev/null)" ]]; then
    pass "Existen pruebas visuales por etapas en deliverables/proofs/"
  else
    if [[ "$AUDIT_SITE" == "true" ]]; then
      fail "Faltan pruebas visuales de Gates en deliverables/proofs/"
    else
      warn "Aún no hay pruebas visuales en deliverables/proofs/ (requeridas en Gate 1, Gate 2 y Gate 4)"
    fi
  fi

  if (cd src && npm run build); then
    pass "Build en src/ completado sin errores"
  else
    fail "El build en src/ falló"
  fi
else
  warn "Aún no existe src/package.json (normal antes de ejecutar la Etapa 3)"
fi

echo "=== Resumen ==="
if [[ "$ERRORS" -gt 0 ]]; then
  echo "Verificación finalizada con $ERRORS error(es) y $WARNINGS advertencia(s)."
  exit 1
fi

echo "Verificación completada con éxito (0 errores, $WARNINGS advertencia(s))."
exit 0
