#!/usr/bin/env python3
"""Écrit sites/<slug>-<v>/CORRECTION-<n>.md depuis la revue data/review/<slug>/<v>.json (correction approche 8,
02/01/2027 : l'agent ne rédige plus le tableau à la main, il complète decision/changement/preuve dans la revue).
Usage : python3 scripts/correction-md.py <slug> <variante>  (n = premier numéro libre). Affiche le chemin écrit."""
import json, os, sys
slug, v = sys.argv[1:3]
rev = json.load(open(f'data/review/{slug}/{v}.json'))
J = lambda p: json.load(open(p)) if os.path.exists(p) else []
sig = lambda d: {(x.get('antipattern'), (x.get('snippet') or '')[:60]) for x in d}
av, ap = J(f'/tmp/claude-0/imp-{slug}-{v}-avant.json'), J(f'/tmp/claude-0/imp-{slug}-{v}-apres.json')
n = 1
while os.path.exists(f'sites/{slug}-{v}/CORRECTION-{n}.md'): n += 1
L = [f"Anti-slop : avant {len(av)}/{len(sig(av))} → après {len(ap)}/{len(sig(ap))} (Impeccable 4.13.20)", '',
     f"# Correction {n} · {slug} / {v} (approche 8, {rev.get('date', '')})", '', f"Statut de la revue : {rev.get('statut')}", '',
     '| id | catégorie | gravité | source | décision | changement | preuve |', '|---|---|---|---|---|---|---|']
cell = lambda t: str(t or '').replace('|', '/').replace('\n', ' ')
for p in rev.get('problemes', []):
    L.append(f"| {p.get('id')} | {p.get('categorie')} | {p.get('gravite')} | {p.get('source', 'captures')} | {p.get('decision', '?')} | {cell(p.get('changement'))} | {cell(p.get('preuve_apres') or p.get('preuve'))} |")
if rev.get('bords'):
    L += ['', '## Contrôle des bords', ''] + [f"- {b.get('id')} : {b.get('decision')} · {cell(b.get('raison'))}" for b in rev['bords']]
if rev.get('parcours_ecartes'):
    L += ['', '## Parcours : défauts écartés', ''] + [f"- {x.get('id')} : {cell(x.get('raison'))}" for x in rev['parcours_ecartes']]
if rev.get('a_verifier'):
    L += ['', '## À vérifier', ''] + [f"- {x.get('sujet')} : {cell(x.get('valeur_site'))} ({cell(x.get('raison'))})" if isinstance(x, dict) else f'- {x}' for x in rev['a_verifier']]
f = f'sites/{slug}-{v}/CORRECTION-{n}.md'; open(f, 'w').write('\n'.join(L) + '\n'); print(f)
