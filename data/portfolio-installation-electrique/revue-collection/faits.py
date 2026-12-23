#!/usr/bin/env python3
"""ie-revue-faits.py <donnees.json> <dossier.md> <page.html>... : nombres et mots-clés absents des données client."""
import re, sys, html as H

ref = open(sys.argv[1], encoding='utf-8').read() + open(sys.argv[2], encoding='utf-8').read()
refn = re.sub(r'\s+', ' ', ref)
for p in sys.argv[3:]:
    t = open(p, encoding='utf-8').read()
    t = re.sub(r'(?s)<(script|style|svg)[^>]*>.*?</\1>', ' ', t)
    t = re.sub(r'(?s)<footer.*?</footer>', ' ', t)
    t = H.unescape(re.sub(r'<[^>]+>', ' ', t))
    t = re.sub(r'\s+', ' ', t)
    manq = []
    for m in re.finditer(r'(?<![\w+])(\d[\d .,]*\d|\d)\s*(%|€|ans?|mois|jours?|h\d\d|kW|kWh|kWc|minutes?|min|heures?|communes?|chantiers?|clients?|interventions?|avis|étoiles?|/5|\+)?', t):
        num = m.group(1).strip()
        if num.replace(' ', '') in ('2026', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'):
            continue
        if num.startswith('32 ') or num.startswith('468') or '09 94' in num:
            continue
        if num not in refn and num.replace(' ', '') not in refn.replace(' ', ''):
            s = max(0, m.start() - 45)
            manq.append(t[s:m.end() + 25].strip())
    print(f'== {p} : {len(manq)} nombres absents des données')
    for x in manq[:14]:
        print('  -', x)
