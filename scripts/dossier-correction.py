#!/usr/bin/env python3
"""Dossier de correction (correction approche 8, 02/01/2027) : prépare pour l'agent identifier-rectifier-site, sans
aucun jeton, tout ce qu'il devait auparavant aller chercher commande par commande. Un seul fichier à lire, plus les
planches et une planche des défauts du parcours.

Usage (orchestrateur, après captures-pages.sh et parcours-visiteur.mjs, dist servi en local) :
  python3 scripts/dossier-correction.py <slug> <variante> --url http://127.0.0.1:<port>
Écrit data/review/<slug>/dossier-<variante>.md (+ dossier-<variante>.json pour verifier-correction.sh) et
.shots-pv-<slug>-<variante>/defauts.png. Affiche une ligne de bilan.

Contenu : couverture et planches à lire ; libellés de brouillon (scan-brouillon.py) ; mesure anti-slop avant
(Impeccable 4.13.20) et ANTISLOP.md ; défauts du parcours visiteur (regroupés, capture encadrée) ; défauts du contrôle
des bords à 390 et 1440 px (captures-pages.sh) et aux largeurs tablette 834 et 1194 px (ajoutés ici), numérotés Bnn,
chacun à trancher ; dates et saisons périmées ; horaires affichés comparés à donnees.json ; texte visible des pages
cibles (sans l'en-tête et le pied communs) ; fichiers sources ; leçons de revision.md."""
import datetime, glob, html, json, os, re, subprocess, sys
from PIL import Image, ImageDraw

ROOT = subprocess.run(['git', 'rev-parse', '--show-toplevel'], capture_output=True, text=True).stdout.strip(); os.chdir(ROOT)
a = sys.argv[1:]
if len(a) < 2 or '--url' not in a: sys.exit(__doc__)
slug, v = a[0], a[1]; url = a[a.index('--url') + 1].rstrip('/')
REV = f'data/review/{slug}'; os.makedirs(REV, exist_ok=True)
SHOTS, PV = f'.shots-a4-{slug}-{v}', f'.shots-pv-{slug}-{v}'
DIST = f'dist/{slug}/{v}'
env = dict(os.environ, PLAYWRIGHT_BROWSERS_PATH='/opt/pw-browsers', DO_NOT_TRACK='1')
md, js = [], {'slug': slug, 'variante': v}
def sh(cmd, t=600):
    try: return subprocess.run(cmd, capture_output=True, text=True, timeout=t, env=env)
    except subprocess.TimeoutExpired: return None
def jload(p, d=None):
    try: return json.load(open(p))
    except Exception: return d

# 1. Couverture et planches
cov = jload(f'{REV}/couverture-{v}.json', {})
pages = cov.get('pages_cibles', [])
planches = [f'{SHOTS}/{p}/planche.png' for p in pages if os.path.exists(f'{SHOTS}/{p}/planche.png')]
md += [f'# Dossier de correction · {slug} / {v}', '', f'Site local : {url}/{slug}/{v}/ · en ligne : https://kyw-test-restaurant.vercel.app/{slug}/{v}/', '',
       '## 1. À lire avec Read, dans un seul message',
       *[f'- `{p}`' for p in planches]]
js['pages_cibles'] = pages; js['couverture'] = {'desktop': cov.get('desktop', []), 'mobile': cov.get('mobile', [])}

# 2. Parcours visiteur : défauts regroupés + planche des défauts importants
pv = jload(f'{REV}/parcours-{v}.json') or jload(f'{PV}/parcours.json', {})
groupes = pv.get('defauts_regroupes', [])
tuiles = []
for g in groupes:
    if g['gravite_suggeree'] in ('important', 'bloquant') and g.get('captures'):
        tuiles.append((g['id'], g['captures'][0]))
if tuiles:
    vign = []
    for gid, p in tuiles[:8]:
        try:
            im = Image.open(p).convert('RGB'); r = 640 / im.width; im = im.resize((640, int(im.height * r))).crop((0, 0, 640, min(int(im.height * r), 760)))
            vign.append((gid, p.split('/')[-2], im))
        except Exception: pass
    if vign:
        h = max(i.height for *_, i in vign) + 26; cols = 2; rows = (len(vign) + 1) // 2
        out = Image.new('RGB', (cols * 650, rows * h), 'white'); d = ImageDraw.Draw(out)
        for k, (gid, app, im) in enumerate(vign):
            x, y = (k % cols) * 650, (k // cols) * h; out.paste(im, (x, y + 24)); d.rectangle((x, y, x + 640, y + 22), fill='#111'); d.text((x + 6, y + 5), f'{gid} · {app}', fill='white')
        out.save(f'{PV}/defauts.png', optimize=True); md.append(f'- `{PV}/defauts.png` (défauts importants du parcours : {", ".join(g for g, *_ in vign)})')
md += ['', '## 2. Parcours visiteur (iPhone, iPad portrait et paysage, PC 1440 et 1280 ; mouvement réduit et 4G lente sur iPhone)',
       f"{len(groupes)} défaut(s) regroupé(s). Confirme ou écarte chacun ; capture d'un défaut mineur seulement si le doute demande de la voir."]
for g in groupes:
    md.append(f"- **{g['id']}** {g['type']} · {g['gravite_suggeree']} · {', '.join(g['appareils'])} · pages {', '.join(g['pages'][:4])}{' …' if len(g['pages']) > 4 else ''} : {g['description']}. Preuve : {' / '.join(str(x) for x in g['preuves'][:2])[:220]}. Capture : `{(g.get('captures') or ['-'])[0]}`")
for n in pv.get('notes', []): md.append(f'- note (pas un défaut) : {n}')
m4g = next((x.get('mesures_4g') for x in pv.get('appareils', []) if x.get('mesures_4g')), None)
if m4g: md.append(f'- mesures 4G lente (accueil, iPhone) : {m4g}')
js['parcours'] = [{'id': g['id'], 'type': g['type'], 'gravite': g['gravite_suggeree'], 'description': g['description']} for g in groupes]

# 3. Contrôle des bords : 390/1440 (captures-pages.sh) + 834/1194 (ici)
bords = []
b0 = jload(f'{REV}/bords-{v}.json', {})
for page, vues in (b0.get('pages') or {}).items():
    for vue, r in vues.items():
        for x in (r or {}).get('violations', []) or []: bords.append((page, vue, x))
        dp = (r or {}).get('debordementPage') or {}
        if dp.get('deborde'): bords.append((page, vue, {'type': 'page', 'texte': f"débordement horizontal {dp.get('scrollWidth')} > {dp.get('largeur')}", 'bord': 'droit', 'distance': 0}))
for p in pages:
    chemin = '' if p == 'accueil' else p.replace('-', '/') + '/'
    if p != 'accueil' and not os.path.exists(f'{DIST}/{chemin}index.html'): chemin = p + '/'
    for vue in ('834x1194', '1194x834'):
        f = f'{SHOTS}/{p}/bords-{vue}.json'
        if not os.path.exists(f): sh(['node', 'scripts/controle-bords.mjs', f'{url}/{slug}/{v}/{chemin}', '--viewport', vue, '--out', f], 120)
        r = jload(f, {}) or {}
        for x in r.get('violations', []) or []: bords.append((p, vue, x))
        dp = r.get('debordementPage') or {}
        if dp.get('deborde'): bords.append((p, vue, {'type': 'page', 'texte': f"débordement horizontal {dp.get('scrollWidth')} > {dp.get('largeur')}", 'bord': 'droit', 'distance': 0}))
# regroupe par élément (même sélecteur ou même texte, même bord) sur toutes les largeurs
grp = {}
for page, vue, x in bords:
    k = (x.get('selecteur') or x.get('texte', ''))[:90] + '|' + str(x.get('bord'))
    g = grp.setdefault(k, {'texte': (x.get('texte') or '')[:70], 'type': x.get('type'), 'bord': x.get('bord'), 'etat': x.get('etat'), 'pages': [], 'vues': [], 'distance': x.get('distance')})
    if page not in g['pages']: g['pages'].append(page)
    if vue not in g['vues']: g['vues'].append(vue)
bl = list(grp.values())[:25]
for i, g in enumerate(bl): g['id'] = f'B{i + 1:02d}'
md += ['', f"## 3. Contrôle des bords (390, 834, 1194, 1440 px) : {len(bl)} élément(s){' (25 premiers)' if len(grp) > 25 else ''}",
       "Chacun demande une décision dans la revue (`bords`: corrige / faux_positif / refuse + raison). Faux positif courant : carte d'un carrousel ou d'une piste qui défile (rognée par construction), photo plein cadre."]
for g in bl: md.append(f"- **{g['id']}** {g['type']} « {g['texte']} » bord {g['bord']} ({g['etat'] or ''} {g['distance']} px) · {', '.join(g['vues'])} · {', '.join(g['pages'][:3])}")
js['bords'] = [{'id': g['id'], 'texte': g['texte'], 'vues': g['vues'], 'pages': g['pages']} for g in bl]

# 4. Brouillon
tmp = f'/tmp/claude-0/scan-{slug}-{v}.json'; os.makedirs('/tmp/claude-0', exist_ok=True)
sh(['python3', 'scripts/scan-brouillon.py', tmp, slug], 300)
sc = (jload(tmp, {}) or {}).get(f'{slug}/{v}', {}) or {}
if isinstance(sc, list): sc = {json.dumps(x, ensure_ascii=False)[:160]: [] for x in sc}
md += ['', f'## 4. Libellés de brouillon (scan) : {len(sc)}']
for lib, pgs in list(sc.items())[:15]: md.append(f'- « {lib[:180]} » · {", ".join(pgs)[:100]}')
js['brouillon_avant'] = len(sc)

# 5. Anti-slop avant + ANTISLOP.md
imp = f'/tmp/claude-0/imp-{slug}-{v}-avant.json'
sh(['bash', '-c', f'npx -y -p impeccable@4.13.20 impeccable detect --json --no-config {DIST}/ > {imp}'], 600)
d = jload(imp, []) or []
dist_ = sorted({(x.get('antipattern'), (x.get('snippet') or '')[:60]) for x in d})
js['antislop_avant'] = {'total': len(d), 'distincts': len(dist_)}
md += ['', f'## 5. Anti-slop avant (Impeccable 4.13.20) : {len(d)}/{len(dist_)} (total/distincts)']
for ap, sn in dist_[:15]: md.append(f'- {ap} : `{sn}`')
af = f'sites/{slug}-{v}/ANTISLOP.md'
if os.path.exists(af):
    t = open(af).read().splitlines()
    garde = [l for l in t if re.search(r'gard|retir|conserv|protég', l, re.I)] if len(t) > 40 else t
    md += ['', '### ANTISLOP.md (ce qui est gardé est protégé, ce qui est retiré ne revient pas)'] + [l[:220] for l in garde[:30]]

# 6. Texte visible, dates périmées, horaires
def visible(p):
    t = open(p, encoding='utf-8', errors='ignore').read()
    t = re.sub(r'(?s)<(script|style|noscript|template|svg)[^>]*>.*?</\1>', ' ', t)
    t = re.sub(r'(?s)<footer[^>]*kyw-footer.*?</footer>', ' ', t)
    t = re.sub(r'(?i)<br\s*/?>|</(p|li|h\d|div|dt|dd|tr|section|article|header|footer|nav|a|button|span|figcaption|label|option)>', '\n', t)
    return [re.sub(r'\s+', ' ', html.unescape(l)).strip() for l in re.sub(r'<[^>]+>', ' ', t).split('\n') if l.strip()]
fich = {}
for p in pages:
    c = f'{DIST}/index.html' if p == 'accueil' else next((x for x in [f'{DIST}/{p}/index.html', f'{DIST}/{p.replace("-", "/")}/index.html'] if os.path.exists(x)), None)
    if c and os.path.exists(c): fich[p] = [l for l in visible(c) if l.strip()]
toutes = [f for f in glob.glob(f'{DIST}/**/index.html', recursive=True) if '/kyw/' not in f]
alltxt = {f: visible(f) for f in toutes}
communs = set.intersection(*[set(x) for x in fich.values()]) if len(fich) > 1 else set()
MOIS = 'janvier|février|fevrier|mars|avril|mai|juin|juillet|août|aout|septembre|octobre|novembre|décembre|decembre'
now = datetime.date.today(); dates = []
for f, lignes in alltxt.items():
    pn = os.path.relpath(os.path.dirname(f), DIST).replace('.', 'accueil')
    for l in lignes:
        hit = None
        for m in re.finditer(rf'\b(\d{{1,2}})?\s*({MOIS})\s+(20\d\d)\b', l, re.I):
            an = int(m.group(3)); mi = [x.split('|')[0] for x in MOIS.split('|')]
            if an < now.year or (an == now.year and m.group(1) is None and False): hit = m.group(0)
        ms = re.search(r"\b(?:(?:carte|menu|suggestion|plat|garniture|formule|offre|édition|collection|saison)s?\s+(?:d[’']|de l[’']|du |de la |de |des )?(?:automne|hiver|printemps|été)|estival\w*|automnal\w*|hivernal\w*|printanier\w*|(?:automne|hiver|printemps|été)\s+20\d\d|du moment|nouvelle carte)\b", l, re.I)
        if ms and not re.search(r"rouleaux? de printemps", l, re.I): hit = hit or ms.group(0)
        m2 = re.search(r"jusqu[’']au\s+(\d{1,2})[/.](\d{1,2})(?:[/.](\d{2,4}))?", l, re.I)
        if m2:
            an = int(m2.group(3) or now.year); an += 2000 if an < 100 else 0
            try:
                if datetime.date(an, int(m2.group(2)), int(m2.group(1))) < now: hit = m2.group(0)
            except ValueError: pass
        for m3 in re.finditer(r'\b(20\d\d)\b', l):
            if int(m3.group(1)) in (now.year - 1, now.year) and re.search(r'carte|menu|saison|édition|collection|offre|promo|horaires', l, re.I): hit = hit or m3.group(0)
        if hit and len(dates) < 14 and (pn, l[:120]) not in [(x[0], x[2]) for x in dates]: dates.append((pn, hit, l[:120]))
md += ['', f'## 6. Dates, saisons et offres peut-être périmées ({now.isoformat()}) : {len(dates)}',
       'Indices seulement : une saison sans date ou une année passée affichée comme actuelle est un problème `contenu` ; une date historique (fondation, avis daté) ne l\'est pas.']
for pn, hit, l in dates: md.append(f'- {pn} : « {hit} » dans « {l} »')
# horaires : lignes affichées avec un jour ou une heure, comparées à donnees.json
don = jload(f'data/restaurants/{slug}/donnees.json', {}) or {}
hor = don.get('horaires') or {}
JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
norm = lambda s: re.sub(r'\s+', ' ', str(s).lower().replace('h', ':').replace('.', ':'))
heures_don = set(re.findall(r'\b(\d{1,2})[:h](\d{2})', ' '.join(str(x) for x in hor.values()))) if isinstance(hor, dict) else set()
heures_don = {f'{int(h)}:{m}' for h, m in heures_don}
lh, ecarts = [], []
for f, lignes in alltxt.items():
    pn = os.path.relpath(os.path.dirname(f), DIST).replace('.', 'accueil')
    for l in lignes:
        if not re.search(r'\b(' + '|'.join(JOURS) + r')\b', l, re.I) and not re.search(r'\b\d{1,2}\s?[h:]\s?\d{0,2}\s?(?:[-–à]|au)\s?\d{1,2}\s?[h:]', l, re.I): continue
        if len(l) > 160: continue
        key = l.lower()
        if key in [x[1].lower() for x in lh]: continue
        lh.append((pn, l))
        for h, m in re.findall(r'\b(\d{1,2})\s?[h:]\s?(\d{2})?\b', l):
            hh = f'{int(h)}:{m or "00"}'
            if heures_don and int(h) <= 24 and hh not in heures_don and not re.search(r'\b(19|20)\d\d\b', l): ecarts.append(f'{pn} : heure {hh} absente de donnees.json dans « {l[:90]} »')
        mr = re.search(r'\b(' + '|'.join(JOURS) + r')\s+(?:à|au)\s+(' + '|'.join(JOURS) + r')\b', l, re.I)
        if mr and isinstance(hor, dict):
            i, j = JOURS.index(mr.group(1).lower()), JOURS.index(mr.group(2).lower())
            span = JOURS[i:j + 1] if i <= j else JOURS[i:] + JOURS[:j + 1]
            faux = [x for x in span if not hor.get(x) or re.search(r'ferm|inconnu|\?|confirmer', str(hor.get(x)), re.I)]
            if faux: ecarts.append(f'{pn} : « {mr.group(0)} » couvre {", ".join(faux)}, fermé ou inconnu dans donnees.json (« {l[:80]} »)')
md += ['', '## 7. Horaires affichés contre donnees.json',
       f'donnees.json : {json.dumps(hor, ensure_ascii=False)[:600]}', f'Écarts probables ({len(set(ecarts))}) :']
for e in sorted(set(ecarts))[:12]: md.append(f'- {e}')
md.append('Lignes affichées avec un jour ou une heure :')
for pn, l in lh[:20]: md.append(f'- {pn} : {l}')
js['horaires_ecarts'] = sorted(set(ecarts))[:12]; js['dates'] = [list(x) for x in dates]

# 7. Texte visible des pages cibles (sans les lignes communes : en-tête, menu, pied)
md += ['', '## 8. Texte visible des pages cibles (lignes communes à toutes les pages retirées)']
budget = 9000
for p, lignes in fich.items():
    t = ' ¶ '.join(l for l in lignes if l not in communs)
    t = t[:max(600, budget // max(1, len(fich)))]
    md.append(f'### {p}\n{t}')
md.append('Lignes communes (en-tête, menu, pied) : ' + ' ¶ '.join(sorted(communs))[:700])

# 8. Sources et leçons
src = sorted(glob.glob(f'sites/{slug}-{v}/src/**/*.*', recursive=True))
md += ['', '## 9. Fichiers sources', ' '.join(os.path.relpath(x, f'sites/{slug}-{v}') + f'({os.path.getsize(x) // 1024}k)' for x in src if not re.search(r'\.(png|jpe?g|webp|avif|svg|woff2?)$', x))[:1500]]
if os.path.exists('agents/lecons/revision.md'):
    md += ['', '## 10. Leçons de correction (agents/lecons/revision.md)'] + [l for l in open('agents/lecons/revision.md').read().splitlines() if l.strip() and not l.startswith('#')][-60:]
open(f'{REV}/dossier-{v}.md', 'w').write('\n'.join(md) + '\n')
json.dump(js, open(f'{REV}/dossier-{v}.json', 'w'), ensure_ascii=False, indent=1)
print(f"{slug}/{v} : dossier {len(' '.join(md)) // 4} jetons env. · planches {len(planches)} · parcours {len(groupes)} · bords {len(bl)} · brouillon {js['brouillon_avant']} · anti-slop {len(d)}/{len(dist_)} · dates {len(dates)} · écarts horaires {len(set(ecarts))}")
