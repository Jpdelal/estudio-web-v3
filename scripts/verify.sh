#!/usr/bin/env bash
set -euo pipefail

# Script de verificación automática para Mentinno Vértice v6.0 (Arquitectura Lean)
# Valida estructura, tokens, reglas anti-IA, CMS anti-403, build y SEO/AEO sobre dist/.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

AUDIT_SITE=false
if [[ "${1:-}" == "--audit-site" ]] || [[ "${1:-}" == "--audit-all" ]]; then
  AUDIT_SITE=true
fi

ERRORS=0
WARNINGS=0

pass() { echo "[OK]   $1"; }
warn() { echo "[WARN] $1"; WARNINGS=$((WARNINGS + 1)); }
fail() { echo "[FAIL] $1"; ERRORS=$((ERRORS + 1)); }

echo "=== Verificación Mentinno Vértice v6.0 (Lean) ==="

# 1. Estructura obligatoria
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

# 2. Validación de design_tokens.json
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
fi

# 3. Reglas editoriales: sin guiones largos (M dashes), sin Lorem ipsum y sin clichés IA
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
  fail "Se detectó texto de relleno 'Lorem ipsum' en entregables o código fuente"
else
  pass "Sin texto de relleno (Lorem ipsum) en entregables ni en src/"
fi

AI_CLICHE_PATTERN="en 3 actos|Acto 1|Acto 2|Acto 3|sin rodeos|en un cajón|primera conversación|siguiente nivel|ecosistema integral|transformar radicalmente|se escapa en silencio|No somos un curso|No entregamos informes"
if [ -d "src/src" ]; then
  if grep -rnEI --exclude-dir=blog "$AI_CLICHE_PATTERN" src/src >/dev/null 2>&1; then
    fail "Se detectaron muletillas robóticas o clichés de IA en textos visibles de src/src/:"
    grep -rnEI --exclude-dir=blog "$AI_CLICHE_PATTERN" src/src || true
  else
    pass "Sin muletillas robóticas de IA ni etiquetas narrativas expuestas en src/src/"
  fi
fi

# 4. Compatibilidad CMS anti-403 SiteGround
if [[ -f "src/public/admin/config.yml" ]]; then
  fail "Se detectó src/public/admin/config.yml (SiteGround bloquea .yml con 403). Usa src/public/admin/config.json."
elif [[ -f "src/public/admin/config.json" ]]; then
  pass "CMS configurado en JSON seguro anti-403 (src/public/admin/config.json)"
fi

# 5. Auditoría de medios, scroll, build y SEO/AEO sobre /src/
if [[ -f "src/package.json" ]]; then
  echo "--- Auditando src/: medios, scroll, build y SEO/AEO ---"

  MEDIA_COUNT=$({ find src/public src/src/assets -type f \( -iname "*.webp" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.avif" -o -iname "*.mp4" \) 2>/dev/null || true; } | wc -l | tr -d ' ')
  if [[ "$MEDIA_COUNT" -gt 0 ]]; then
    pass "Activos visuales reales detectados en src/: $MEDIA_COUNT archivo(s)"
  elif [[ "$AUDIT_SITE" == "true" ]]; then
    fail "El sitio en src/ no contiene imágenes ni videos reales"
  else
    warn "El sitio en src/ aún no contiene imágenes/videos reales"
  fi

  if grep -rni --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=.astro \
    -E "animation-timeline|ScrollTrigger|lenis|view-timeline|scroll-timeline" src/ >/dev/null 2>&1; then
    pass "Se detectaron primitivas de scroll interactivo / scrollytelling en src/"
  elif [[ "$AUDIT_SITE" == "true" ]]; then
    fail "No se detectaron primitivas de scroll interactivo en src/"
  else
    warn "No se detectaron primitivas de scroll interactivo en src/"
  fi

  if (cd src && ASTRO_BASE=/ npm run build); then
    pass "Build en src/ completado sin errores"
  else
    fail "El build en src/ falló"
  fi

  # 6. Auditoría SEO/AEO automática sobre src/dist/
  if [[ "$AUDIT_SITE" == "true" ]] && [[ -d "src/dist" ]] && command -v python3 >/dev/null 2>&1; then
    if python3 - <<'PY'
import os, re, html, xml.etree.ElementTree as ET

DIST = "src/dist"
sm_path = os.path.join(DIST, "sitemap.xml")
assert os.path.isfile(sm_path), "Falta sitemap.xml en dist/"
assert os.path.isfile(os.path.join(DIST, "robots.txt")), "Falta robots.txt en dist/"

tree = ET.parse(sm_path)
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
sm_urls = [el.text for el in tree.findall(".//s:url/s:loc", ns)]
assert len(sm_urls) > 0, "sitemap.xml está vacío"
assert all(u.endswith("/") for u in sm_urls), "URL sin barra final en sitemap.xml"

checked = 0
titles, descs = set(), set()
for root, _, files in os.walk(DIST):
    for fn in files:
        if fn != "index.html":
            continue
        full = os.path.join(root, fn)
        rel = os.path.relpath(full, DIST)
        if rel.startswith("admin/") or rel.startswith("gracias/"):
            continue
        raw = open(full, encoding="utf-8").read()
        checked += 1
        mt = re.search(r"<title>(.*?)</title>", raw, re.S)
        md = re.search(r'<meta name="description" content="([^"]*)"', raw)
        mc = re.search(r'<link rel="canonical" href="([^"]*)"', raw)
        h1s = re.findall(r"<h1\b", raw)
        t = html.unescape(mt.group(1)).strip() if mt else ""
        d = html.unescape(md.group(1)).strip() if md else ""
        c = mc.group(1).strip() if mc else ""
        assert 0 < len(t) <= 60, f"Title inválido ({len(t)} chars) en {rel}: {t}"
        assert 0 < len(d) <= 155, f"Description inválida ({len(d)} chars) en {rel}"
        assert c.startswith("https://") and c.endswith("/"), f"Canonical sin barra final en {rel}: {c}"
        assert len(h1s) == 1, f"Se esperaba 1 H1 en {rel}, encontrados {len(h1s)}"
        titles.add(t)
        descs.add(d)

assert len(titles) == checked, f"Títulos duplicados ({len(titles)}/{checked})"
assert len(sm_urls) == checked, f"sitemap.xml tiene {len(sm_urls)} URLs pero dist/ tiene {checked} páginas indexables"
print(f"SEO/AEO OK: {checked} páginas indexables, 100% títulos <=60, desc <=155, canónicas con '/', 1 H1, sitemap.xml y robots.txt.")
PY
    then
      pass "Auditoría SEO/AEO automatizada sobre src/dist/ aprobada al 100%"
    else
      fail "La auditoría SEO/AEO sobre src/dist/ detectó incumplimientos"
    fi
  fi
else
  warn "Aún no existe src/package.json (normal antes de Gate 1)"
fi

echo "=== Resumen ==="
if [[ "$ERRORS" -gt 0 ]]; then
  echo "Verificación finalizada con $ERRORS error(es) y $WARNINGS advertencia(s)."
  exit 1
fi

echo "Verificación completada con éxito (0 errores, $WARNINGS advertencia(s))."
exit 0
