#!/usr/bin/env python3
"""Remplace une fonction fléchée exportée `export const NOM = (...) => {...};` (ou à une ligne) d'un fichier TS par
une nouvelle définition (passe défauts communs entreprise-generale-v2). Usage :
  eg-remplacer-fn.py <fichier> <NOM> '<nouvelle définition complète>' [import]
Si « import » est donné, ajoute `import { legendeCourte as courteSocle } from './legendes';` après le premier import."""
import re, sys
p, nom, neuf = sys.argv[1], sys.argv[2], sys.argv[3]
s = open(p, encoding='utf8').read()
m = re.search(r'^export const ' + re.escape(nom) + r'\b[^\n]*', s, re.M)
if not m:
    sys.exit(f'ABSENT {nom} dans {p}')
a = m.start()
# fin : si la ligne contient « => { » non refermé, on suit les accolades ; sinon fin de l'instruction « ; » en fin de ligne.
i = s.index('=>', a)
j = i + 2
while s[j] == ' ':
    j += 1
if s[j] == '{':
    prof = 0
    k = j
    while True:
        if s[k] == '{': prof += 1
        elif s[k] == '}':
            prof -= 1
            if prof == 0: break
        k += 1
    b = s.index(';', k) + 1
else:
    b = s.index(';\n', j) + 1
s = s[:a] + neuf + s[b:]
if len(sys.argv) > 4 and "from './legendes'" not in s:
    k = s.index('\nimport ')
    s = s[:k] + "\nimport { legendeCourte as courteSocle } from './legendes';" + s[k:]
open(p, 'w', encoding='utf8').write(s)
print('ok', p, nom)
