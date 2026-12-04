# QA build : de-vous-a-nous / legacy

Passe : build · Phase : test · Rôle : captures · Serveur local : `dist/` sur http://127.0.0.1:4503 (arrêté après la passe)

Build : `node scripts/build-site.mjs sites/de-vous-a-nous-legacy` : exit 0, `dist/de-vous-a-nous/legacy/` (2 pages : index, 404).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| home | http://127.0.0.1:4503/de-vous-a-nous/legacy/ | /home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-build/home/planche.png |
| 404 | http://127.0.0.1:4503/__shoot-missing-page-… (page absente) | /home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-de-vous-a-nous-legacy-build/404/planche.png |

Note : `planche.py` lit `--colonnes` et `--largeur` par position dans `sys.argv` ; les options passées ici n'ont pas été prises en compte (planches générées avec les valeurs par défaut, 1920 px de large, 4 colonnes de 480 px selon la largeur obtenue).

## Chiffres (report.json)

### home

| Mesure | Desktop | Mobile |
|---|---|---|
| LCP (ms) | 536 | 856 |
| CLS | 0.001 | 0 |
| Débordement horizontal | non | non |
| Éléments débordants (offenders) | 0 | 0 |
| Cibles tactiles trop petites | 8 | 0 |
| FPS au défilement (worst frame ms) | 61 (17) | 61 (17) |
| loadMs / settledMs | 858 / 3581 | 2835 / 5240 |
| H1 | « De Vous à Nous » | « De Vous à Nous » |

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious ; 71 contrastNeedsReview.
- Clavier : 12 arrêts de tabulation, skip-link en premier : false, sans focus visible : 0, focus invisible : 0, piège : non.
- Cibles desktop trop petites : « Voir sur la carte » 114x21 ; « restaurantdevousanous@yahoo.fr » 242x21 ; « 071 47 47 03 » 81x18 ; « restaurantdevousanous@ya » 212x18 ; Facebook 62x18 ; « Fiche sur resto.be » 112x18 ; Guide Michelin 92x18 ; Gault&Millau 81x18.
- Survol (7 cibles) : h-01 « Entrées » react none ; h-02 « Réserver au 071 47 47 03 » react color ; h-03 « Voir le Menu Dégustation » react pixels ; h-04 « Voir sur la carte » react none ; h-05 « 071 47 47 03 » react color ; h-06 « restaurantdevousanous@yahoo.fr » react color ; h-07 « De Vous à Nous » react none.
- Mouvement réduit : texte masqué 0 ; mouvement après chargement : non.
- Mobile : GL désactivé (glOn false) sur les deux profils.

### 404

| Mesure | Desktop | Mobile |
|---|---|---|
| LCP (ms) | 44 | 228 |
| CLS | 0 | 0 |
| Débordement horizontal | non | non |
| Cibles trop petites | 1 | 1 |
| FPS au défilement | 60 | 61 |
| H1 | « Page introuvable » | « Page introuvable » |

- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious : `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis.
- Clavier : 3 arrêts, focus visible OK, pas de piège.
- Cible trop petite : « la page d'accueil » 128x20 (desktop et mobile).

## Audit (audit.mjs, /de-vous-a-nous/legacy/)

- Résultat : **0 FAIL, 8 WARN**.
- WARN :
  1. missing og:image
  2. missing twitter:card
  3. phrase répétée 2x : « Rue de Grand Bry 42, 6110 Montigny-le-Tilleul »
  4. phrase répétée 2x : « Les produits sont frais : des changements peuvent survenir dans les pr… »
  5. phrase répétée 3x : « Midi 12 h 00 à 14 h 00 Soir 19 h 00 à 21 h 00 »
  6. no robots.txt
  7. no sitemap
  8. police ttf/otf livrée : ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Ncs2Za4Q.ttf (woff2 attendu)
- Poids : page la plus lourde ~1185 KB ; HTML 6, JS 1 (gz), CSS 6 (gz), polices 103, images 1068 (KB).

## Fichiers

Aucun fichier source modifié. Pas de commit. Journaux : `.logs/de-vous-a-nous-legacy-build-*.log`.
