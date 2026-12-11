# ETAT : pizza-mania-florennes-portfolio (phase 3 sur 3 terminée (QA), 11/12/2026)

## Fait en phase 1
- Gabarit affiche, `site.ts` (carte 75 lignes, horaires, 4 avis Takeaway réels), pages accueil / carte / commander / avis / 404, plat SVG, favicon, OG.

## Fait en phase 2 (motion, signature, états, mobile, reduced-motion, finitions)
- **Grilles bornées** (`minmax(0, 1fr)` sur toutes les `grid-template-columns` de base.css, `.hero` et `.affiche--plein`) : le marquee nowrap élargissait le hero à 34 000 px ; le plat du hero était hors écran (x = 33 905) et « La carte » débordait au téléphone. Corrigé (plat visible à 1440 et 390).
- **Signature « Ça s'empile »** : le ScrollTrigger visait la scène sticky (plage de scrub nulle, pile complète d'emblée). Il vise maintenant `.empile` : les couches tombent une à une, les items 01 à 05 s'allument, le prix « 15 € » n'apparaît qu'au dernier état (cadre et chiffres cachés avant). Scène tenue dans l'écran (liste, pizza et prix plafonnés en `svh`).
- **Tour du monde** : titre déplacé dans la scène épinglée (`.galerie__scene`, 100svh centrée, plus de vide sous les cartes) ; cartes en aplat à grille `minmax(0, 1fr)`, tailles de h3 et prix réduites (plus de texte rogné) ; en reduced motion sur desktop, bande en scroll natif (`overflow-x: auto`).
- **Horaires** : cartes à 4 colonnes sans débordement (`dd` en `clamp(2rem, 3.4vw, t-xl)`).
- **Définition** : double numérotation « 1. 1. » supprimée (`ol.definition`).
- **Pastille d'ouverture et « aujourd'hui »** : heure lue par `Intl` Europe/Brussels (testé `page.clock` + fuseau New York : 19h = « Ouvert jusqu'à 22h00 », 16h = « Ouvre à 17h30 », 23h30 = « Fermé · ouvre samedi 17h30 », dimanche 22h30 = « ouvre lundi »).
- Plat du hero : la lévitation porte sur le `svg`, plus sur l'hôte du reveal (décalage de 39 px). Titre `$la pizza` corrigé en « La pizza » (aria-label des deux plats). Commentaire « Réserver une table » nettoyé.
- Contrôles passés : aucun débordement horizontal ni erreur console à 320, 360, 390, 1440 sur les 5 pages ; clics réels d'en-tête en 1440 (liens internes naviguent, lien Takeaway non couvert) ; bas de page /carte/ en fenêtre (bande, mention Maquette KYW, logo KYW visibles) ; reduced motion 1440 et 390 (aucun texte caché, pile complète, liste allumée, galerie native, `scrollWidth` = fenêtre).
- Build OK : `scripts/q.sh pm2-build node scripts/build-site.mjs sites/pizza-mania-florennes-portfolio` (5 pages).

## Reste (phase 3 / captures)
- Shoot et audit complets (agent « captures »), axe (contrastes : texte crème sur vert, `.horaires__jour dd`), LCP, clavier complet, `hover` des cartes.
- Au téléphone la galerie « tour du monde » est en scroll-snap natif : vérifier la capture 390 des cartes de droite.
- RAPPORT.md à écrire en phase 3. `gabarits/UTILISATION.md` (protégé) : affiche : makimono, incorrect, pizza-mania-florennes.
- Défauts du gabarit affiche (marquee/grilles, ScrollTrigger de la scène sticky, `.definition ol`) : consignés en proposition dans `data/usage/test-4/lecons-proposees/pizza-mania-florennes.md` ; `gabarits/` non modifié.

## Pièges
- Serveur de test : `serve.mjs dist --port 4471` (arrêté). Un `sed -n` de plus de 80 lignes ou un `python3 scripts/…` hors `q.sh` est refusé par le hook, même dans un heredoc.
- `DESIGN.md` mentionne encore la signature scrub sur `[data-empile]` : le trigger est maintenant `.empile`.

## Phase 3 (QA, 11/12/2026)
- QA-build.md absent : QA ciblée faite ici. Corrigé : aria-label SplitText (`aria: 'none'`), double contentinfo (Footer en div), contraste `.lead` (graisse 700), légende signature. Détail dans RAPPORT.md.
- Reste accepté : contraste des items non allumés de « Ça s'empile » (opacité 0,32 transitoire). Build final OK. Serveur 4473 arrêté.

## Relecture passe 2 (11/12/2026)
Verdict A_CORRIGER (0 F0, 0 F1, 2 F2). Reste à corriger : F2-1 contraste des ingrédients de carte à 390 px (vert 3,78:1, rouge 4,29:1), F2-2 phrase « Pour l'emporter, confirmez avec le restaurant ». Détails et F3 dans REVUE-2.md.
