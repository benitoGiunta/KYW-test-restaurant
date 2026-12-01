# ETAT o-poke awwwards, construction phase 3 (01/12/2026)

## Phase 3 (QA) faite
- Contraste des bandes et cibles du pied corrigés, build OK, accueil revérifié (axe 0, smallTargets vide, 0 FAIL). RAPPORT.md écrit.
- Reste : jury, OG à revoir, 404 note du pied KYW (paquet), relecture à l'oeil des contrastNeedsReview.


## Fait (phase 1)
- DESIGN.md, contenu `site.ts`, 5 pages statiques, engine, tokens, polices, favicon, og.png ; voir DESIGN.md.

## Fait (phase 2)
- `src/motion/nappage.ts` (pilote du nappage : bandes et lignes de sauce scrubbées, barre du pied et bande Commande nappées une fois, 404 à l'intro, gouttes au pointeur et au repos, anneau du hero qui respire, transition de page par nappe de sauce tirée au sort + nom), `idle.ts`, `menu.ts`, `setup.ts`.
- Reveals déclaratifs sur toutes les pages (`data-split`, `data-reveal`, `data-intro`).
- Hovers sous `(hover: hover)`, mêmes états au focus, `:active` ; lien du pied KYW souligné au survol.
- Menu mobile sous 600 px (bouton Menu, panneau Chilli plein écran, focus piégé, Échap, retour du focus) ; hero mobile sans trou ; mot du rideau limité en taille.
- Build OK (`scripts/q.sh build pnpm build:site sites/o-poke-awwwards`). Contrôles navigateur ciblés : 0 erreur console, débordement 390 = 0, réduit sans texte caché ni clip-path. Captures de travail dans `.shots/p2-*` (non commitées).
- DESIGN.md : checklist 19 à 47 cochée avec preuves (35, 36, 39, 44, 45 à confirmer par report.json).

## Reste (phase 3)
- Shoot complet (agent captures), lire `hover`, `idleMotion`, `reduced`, `keyboard`, contraste, LCP (le hero n'a pas de loader ; h1 en SplitText chars).
- OG composée (rond + mot), RAPPORT.md (données douteuses listées dans l'ETAT de phase 1 : Arizona 3,90/3,80, « moutarde sucrée », e-mail de restaurants.json, avis Takeaway.com), jury.
- Petit défaut vu : sur la 404 (fond Chilli), le rond rouge du logo de l'en-tête se voit peu ; le bouton Commander de l'en-tête y reçoit une bordure claire (`body:has(.perdu)`).

## Décisions et pièges
- Pas de loader, pas de GL, pas de follower (`#cursor` absent) : décisions de la Concept Card.
- Le clip-path découpe la bande entière (fond et texte) : jamais de texte foncé sur le fond soja pendant le nappage.
- Le polygone de nappe vaut `none` à n = 1 (pas de coût de rendu au repos) ; le ticker ne redessine que les nappes en mouvement.
- `planche.py` et `curl -o` doivent passer par `scripts/q.sh` (hook).
- Serveur de test port 4418 arrêté (PID dans `.logs/opoke-aw2-serve.pid`).

## Révision 1
Fait : T-1, A-1, A-2, A-3, C-1 (voir REVISION-1.md). Reste : F3 non traités. Piège : is-loaded absent sur pages en navigation directe, attendre 6 s.

## Revue 2 (relecteur-site)
Verdict PUBLIABLE, 0 F0/F1/F2, 6 F3 restants (P-1, I-1, U-1, T-2, H-1, L-1) listés dans REVUE-2.md. QA-revue2.md absent : captures faites par le relecteur (.shots/r2/).
