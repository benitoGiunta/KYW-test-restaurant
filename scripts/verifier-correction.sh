#!/usr/bin/env bash
# Vérification après correction (correction approche 8, 02/01/2027) : une seule commande pour tout ce que l'agent
# identifier-rectifier-site faisait en 5 à 8 appels (build, scan brouillon, mesure anti-slop après, parcours visiteur
# après, contrôle des bords après, captures après). Sortie courte (≤ 30 lignes) : c'est elle que l'agent lit.
# Usage : scripts/q.sh verif-<slug>-<v> scripts/verifier-correction.sh <slug> <variante> [page-touchée…]
#   page-touchée = nom de page des planches (accueil, carte, infos…) dont l'affichage a changé ; aucune = pas de capture.
# Lit data/review/<slug>/dossier-<v>.json (écrit par dossier-correction.py) et data/review/<slug>/<v>.json (revue).
# Écrit .shots-pv-<slug>-<v>-apres/, .shots-a4-apres-<slug>-<v>/<page>/planche.png, et garde pour la relecture
# data/review/<slug>/relecture/<v>/<page>-avant.webp et -apres.webp (planches réduites). Code 1 si le build échoue.
set -u
ROOT="$(git rev-parse --show-toplevel)"; cd "$ROOT"
slug="$1"; v="$2"; shift 2; touchees=("$@")
export PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers DO_NOT_TRACK=1
mkdir -p .logs /tmp/claude-0
log=".logs/corr-build-$slug-$v.log"
if ! node scripts/build-site.mjs "sites/$slug-$v" > "$log" 2>&1; then echo "BUILD ÉCHEC ($log) :"; tail -8 "$log"; exit 1; fi
echo "build : ok"
python3 scripts/scan-brouillon.py "/tmp/claude-0/scan-$slug-$v-apres.json" "$slug" >/dev/null 2>&1
npx -y -p impeccable@4.13.20 impeccable detect --json --no-config "dist/$slug/$v/" > "/tmp/claude-0/imp-$slug-$v-apres.json" 2>/dev/null
srv=""; for essai in 1 2 3 4 5; do port=$((9600 + RANDOM % 400)); node .claude/skills/awwwards/scripts/serve.mjs dist --port "$port" >/dev/null 2>&1 & srv=$!
  curl -s --retry 15 --retry-connrefused --retry-delay 1 -o /dev/null "http://127.0.0.1:$port/" && kill -0 "$srv" 2>/dev/null && break; kill "$srv" 2>/dev/null; srv=""; done
trap '[ -n "$srv" ] && kill $srv 2>/dev/null' EXIT
base="http://127.0.0.1:$port/$slug/$v/"
timeout 600 node scripts/parcours-visiteur.mjs "$base" --out ".shots-pv-$slug-$v-apres" >/dev/null 2>&1
pages_bords=$(python3 -c "import json;d=json.load(open('data/review/$slug/dossier-$v.json'));print(' '.join(sorted({p for b in d.get('bords',[]) for p in b['pages']})))" 2>/dev/null)
for p in $pages_bords; do chemin=$([ "$p" = accueil ] || echo "$p/"); [ "$p" != accueil ] && [ ! -f "dist/$slug/$v/$p/index.html" ] && chemin="$(echo "$p" | tr '-' '/')/"
  for vue in 390 834x1194 1194x834 1440; do timeout 120 node scripts/controle-bords.mjs "$base$chemin" --viewport "$vue" --out ".shots-pv-$slug-$v-apres/bords-$p-$vue.json" >/dev/null 2>&1; done; done
rel="data/review/$slug/relecture/$v"; mkdir -p "$rel"
for p in "${touchees[@]}"; do chemin=$([ "$p" = accueil ] || echo "$p/"); [ "$p" != accueil ] && [ ! -f "dist/$slug/$v/$p/index.html" ] && chemin="$(echo "$p" | tr '-' '/')/"
  o=".shots-a4-apres-$slug-$v/$p"; rm -rf "$o"; timeout 90 node scripts/capture-page.mjs "$base$chemin" "$o" >/dev/null 2>&1
  ls "$o"/[dm]-*.png >/dev/null 2>&1 && python3 scripts/planche.py "$o/planche.png" "$o"/d-*.png "$o"/m-*.png --colonnes 4 --largeur 480 >/dev/null 2>&1
  python3 - "$p" "$o/planche.png" ".shots-a4-$slug-$v/$p/planche.png" "$rel" <<'PY'
import sys, os
from PIL import Image
p, apres, avant, rel = sys.argv[1:]
for src, suf in ((avant, 'avant'), (apres, 'apres')):
    if os.path.exists(src):
        im = Image.open(src).convert('RGB'); r = 1200 / im.width; im.resize((1200, int(im.height * r))).save(f'{rel}/{p}-{suf}.webp', quality=72)
PY
done
python3 - "$slug" "$v" "${touchees[@]}" <<'PY'
import json, os, sys, glob
slug, v, touchees = sys.argv[1], sys.argv[2], sys.argv[3:]
J = lambda p, d=None: (json.load(open(p)) if os.path.exists(p) else d)
dos = J(f'data/review/{slug}/dossier-{v}.json', {}) or {}
sc = (J(f'/tmp/claude-0/scan-{slug}-{v}-apres.json', {}) or {}).get(f'{slug}/{v}', {}) or {}
print(f"brouillon : {dos.get('brouillon_avant')} avant → {len(sc)} après" + ''.join(f"\n  reste : « {k[:140]} » {', '.join(p)[:60]}" for k, p in list(sc.items())[:4]))
av = J(f'/tmp/claude-0/imp-{slug}-{v}-avant.json', []) or []; ap = J(f'/tmp/claude-0/imp-{slug}-{v}-apres.json', []) or []
sig = lambda d: {(x.get('antipattern'), (x.get('snippet') or '')[:60]) for x in d}
nouv = sig(ap) - sig(av); a0 = dos.get('antislop_avant', {'total': len(av), 'distincts': len(sig(av))})
print(f"anti-slop : avant {a0['total']}/{a0['distincts']} → après {len(ap)}/{len(sig(ap))}" + (' (HAUSSE)' if len(sig(ap)) > a0['distincts'] else ''))
for ap_, sn in sorted(nouv)[:5]: print(f"  nouveau : {ap_} `{sn}`")
pv0 = {(g['type'], g['description']): g for g in dos.get('parcours', [])}
pv1 = {(g['type'], g['description']): g for g in (J(f'.shots-pv-{slug}-{v}-apres/parcours.json', {}) or {}).get('defauts_regroupes', [])}
disp = [pv0[k]['id'] for k in pv0 if k not in pv1]; rest = [pv0[k]['id'] for k in pv0 if k in pv1]
new = [g for k, g in pv1.items() if k not in pv0]
print(f"parcours : {len(pv0)} avant → {len(pv1)} après · disparus {', '.join(disp) or '-'} · restants {', '.join(rest) or '-'}")
for g in new[:5]: print(f"  NOUVEAU {g['gravite_suggeree']} : {g['description']} ({', '.join(g['appareils'])}) capture {(g.get('captures') or ['-'])[0]}")
restants_b = []
for b in dos.get('bords', []):
    enc = False
    for f in glob.glob(f'.shots-pv-{slug}-{v}-apres/bords-*.json'):
        for x in (J(f, {}) or {}).get('violations', []) or []:
            if (x.get('texte') or '')[:70] == b['texte']: enc = True
    if enc: restants_b.append(b['id'])
rev = J(f'data/review/{slug}/{v}.json', {}) or {}
dec = {x.get('id'): x.get('decision') for x in rev.get('bords', [])}
manq = [b['id'] for b in dos.get('bords', []) if b['id'] not in dec]
corr_rest = [i for i in restants_b if dec.get(i) == 'corrige']
print(f"bords : {len(dos.get('bords', []))} avant · encore présents {', '.join(restants_b) or '-'}" + (f" · décision manquante {', '.join(manq)}" if manq else '') + (f" · marqués corrigés mais encore là {', '.join(corr_rest)}" if corr_rest else ''))
print(f"revue : statut {rev.get('statut')} · {len(rev.get('problemes', []))} problème(s) · à vérifier {len(rev.get('a_verifier', []))}" + ('' if 'a_verifier' in rev else ' (champ a_verifier absent)'))
for p in touchees:
    f = f'.shots-a4-apres-{slug}-{v}/{p}/planche.png'
    print(f"capture après {p} : {f if os.path.exists(f) else 'ÉCHEC'}")
PY
