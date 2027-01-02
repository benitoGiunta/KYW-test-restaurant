#!/usr/bin/env python3
"""Liste unique des valeurs « à vérifier » (correction approche 8, 02/01/2027) : rassemble les champs a_verifier de
toutes les revues data/review/<slug>/<variante>.json dans data/review/A-VERIFIER.json et A-VERIFIER.md (une ligne par
valeur : restaurant, variante, sujet, valeur affichée, raison, date de la revue). Usage : python3 scripts/a-verifier.py"""
import glob, json, os
rows = []
for f in sorted(glob.glob('data/review/*/*.json')):
    b = os.path.basename(f)[:-5]
    if '-' in b and b.split('-')[0] in ('couverture', 'bords', 'parcours', 'dossier', 'brouillon') or b.endswith(('-a6', '-a7')): continue
    try: d = json.load(open(f))
    except Exception: continue
    if not isinstance(d, dict): continue
    for x in d.get('a_verifier', []) or []:
        x = x if isinstance(x, dict) else {'sujet': str(x)}
        rows.append({'restaurant': d.get('restaurant') or f.split('/')[2], 'variante': d.get('variante') or b, 'date': d.get('date', ''), **x})
json.dump(rows, open('data/review/A-VERIFIER.json', 'w'), ensure_ascii=False, indent=1)
L = ['# Valeurs à vérifier (toutes les revues de correction)', '', f'{len(rows)} valeur(s). Généré par scripts/a-verifier.py.', '', '| restaurant | variante | sujet | valeur affichée | raison | revue |', '|---|---|---|---|---|---|']
L += [f"| {r['restaurant']} | {r['variante']} | {r.get('sujet', '')} | {r.get('valeur_site', '')} | {r.get('raison', '')} | {r.get('date', '')} |".replace('\n', ' ') for r in rows]
open('data/review/A-VERIFIER.md', 'w').write('\n'.join(L) + '\n'); print(f'{len(rows)} valeur(s) → data/review/A-VERIFIER.md')
