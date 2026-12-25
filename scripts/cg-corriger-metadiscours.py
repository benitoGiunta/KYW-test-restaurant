#!/usr/bin/env python3
"""Passe défauts communs consultants-gestion (25/12/2026) : retire le méta-discours sur l'origine des chiffres et des
contenus dans le socle et les gabarits (remplacements exacts ; signale tout motif absent). Idempotent."""
import sys
G = 'gabarits/consultants-gestion-'
R = [
    ('gabarits/_socle-consultants-gestion/src/pages/index.astro', '${c.libelle}, chiffre déclaré par le cabinet.', '${c.libelle}.'),
    ('gabarits/_socle-consultants-gestion/src/pages/cabinet.astro', '${c.libelle}, chiffre déclaré par le cabinet.', '${c.libelle}.'),
    (G + 'd05/src/pages/etudes-de-cas/index.astro',
     "`Le registre des opérations annoncées par le cabinet${anneeUnique ? ` en ${anneeUnique}` : ''} (${transactions.length})`",
     "`Opérations${anneeUnique ? ` ${anneeUnique}` : ''} (${transactions.length})`"),
    (G + 'd07/src/pages/expertises/[id].astro', '<dt>Au registre du cabinet</dt>', '<dt>Opérations accompagnées</dt>'),
    (G + 'd07/src/pages/expertises/[id].astro', '`${ops.length} opérations au registre du cabinet`', '`${ops.length} opérations accompagnées`'),
    (G + 'd07/src/pages/expertises/[id].astro', 'parmi les histoires publiées par le cabinet.', 'parmi les études de cas.'),
    (G + 'd09/src/pages/expertises/[id].astro', "fr('Au registre du cabinet')", "fr('Opérations accompagnées')"),
    (G + 'd10/src/pages/index.astro',
     "'Le registre des opérations publiées par le cabinet : chaque ligne nomme l’entreprise, son secteur et, quand il est publié, le rôle du cabinet.'",
     "'Les opérations accompagnées en 2026 : chaque ligne nomme l’entreprise, son secteur et, le cas échéant, le rôle du cabinet.'"),
    (G + 'd12/src/pages/etudes-de-cas/index.astro',
     "`Opérations publiées par le cabinet sur son site, sans date d’opération${cabinet.chiffres?.[0] ? ` : le chiffre FUSACQ (${cabinet.chiffres[0].valeur} en 2025) compte une seule année` : ''}.`",
     "`Opérations 2026${cabinet.chiffres?.[0] ? `. En 2025 : ${cabinet.chiffres[0].valeur} ${cabinet.chiffres[0].libelle}` : ''}.`"),
    (G + 'd13/src/pages/index.astro', '`Au registre du cabinet : ${transactions.length} opérations`', '`Opérations 2026 : ${transactions.length}`'),
    (G + 'd13/src/pages/index.astro', '<h2 class="section__titre">Au registre du cabinet</h2>', '<h2 class="section__titre">Opérations 2026</h2>'),
    (G + 'd14/src/pages/index.astro',
     '`Sur ce site : ${transactions.length} opérations publiées par le cabinet en 2026, dont ${references.length} racontées en études de cas.`',
     '`Opérations 2026 : ${transactions.length}, dont ${references.length} racontées en études de cas.`'),
    (G + 'd15/src/pages/expertises/[id].astro', "'opérations' : 'opération'} au registre du cabinet`", "'opérations accompagnées' : 'opération accompagnée'}`"),
]
ko = 0
for f, a, b in R:
    s = open(f, encoding='utf8').read()
    if a in s:
        open(f, 'w', encoding='utf8').write(s.replace(a, b)); print('ok', f)
    elif b in s:
        print('déjà', f)
    else:
        ko += 1; print('ABSENT', f, a[:60])
sys.exit(1 if ko else 0)
