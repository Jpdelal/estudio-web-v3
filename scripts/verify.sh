#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

ERRORS=0

pass() { printf '[OK]   %s\n' "$1"; }
warn() { printf '[WARN] %s\n' "$1"; }
fail() { printf '[FAIL] %s\n' "$1"; ERRORS=$((ERRORS + 1)); }

echo "=== Verificación Estudio Digital Agéntico v3.0 ==="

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
import json, sys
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

# 3. Reglas editoriales: sin guiones largos (M dashes) ni Lorem ipsum en proyecto
SCAN_TARGETS=("index.html" "ORCHESTRATOR.md" "agents" "context" "deliverables" "src")
EM_DASH=$'\xe2\x80\x94'

if grep -rn --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro "$EM_DASH" "${SCAN_TARGETS[@]}" >/dev/null 2>&1; then
  fail "Se detectaron guiones largos (M dashes) en archivos del proyecto:"
  grep -rn --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro "$EM_DASH" "${SCAN_TARGETS[@]}" || true
else
  pass "Sin guiones largos (M dashes) detectados"
fi

if grep -rni --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro \
  --exclude="ORCHESTRATOR.md" --exclude="01_creative_copy.md" --exclude="04_frontend_engineering.md" \
  --exclude="07_qa_audit.md" --exclude="01_brand_dna.md" --exclude="index.html" --exclude="README.md" \
  --exclude="qa_report.md" \
  "lorem ipsum" "${SCAN_TARGETS[@]}" >/dev/null 2>&1; then
  fail "Se detectó texto de relleno 'Lorem ipsum' en entregables o código fuente:"
  grep -rni --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=dist --exclude-dir=.next --exclude-dir=.astro \
    --exclude="ORCHESTRATOR.md" --exclude="01_creative_copy.md" --exclude="04_frontend_engineering.md" \
    --exclude="07_qa_audit.md" --exclude="01_brand_dna.md" --exclude="index.html" --exclude="README.md" \
    --exclude="qa_report.md" \
    "lorem ipsum" "${SCAN_TARGETS[@]}" || true
else
  pass "Sin texto de relleno (Lorem ipsum) en entregables ni en src/"
fi

# 4. Build del código fuente en /src/ si existe package.json
if [[ -f "src/package.json" ]]; then
  echo "--- Detectado src/package.json: ejecutando build ---"
  if (cd src && npm run build); then
    pass "Build en src/ completado sin errores"
  else
    fail "El build en src/ falló"
  fi
else
  warn "Aún no existe src/package.json (normal antes de ejecutar la Etapa 2)"
fi

echo "=== Resumen ==="
if [[ "$ERRORS" -gt 0 ]]; then
  echo "Verificación finalizada con $ERRORS error(es)."
  exit 1
fi

echo "Verificación completada con éxito (0 errores)."
exit 0
