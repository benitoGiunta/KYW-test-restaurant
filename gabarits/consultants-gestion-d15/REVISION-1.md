# Révision 1 · consultants-gestion-d15 (verdict JURY-1 : A_REVISER, 6,7)

Build : `scripts/build-site.mjs gabarits/consultants-gestion-d15` OK. Contrôle final : `qa/controle-revision.json`,
**0 FAIL**, 6 WARN page-pauvre (fiches peu documentées, cas prévu au cahier). Accueil seul : 4 contrôles de suite en
`--paralleles 2` à 0 FAIL (le FAIL h1-accueil intermittent est réglé, voir n° 12). Captures avant/après :
`qa/revision-1/` (planche-acc : signature 1440/1024/1024 réduit ; planche-pages et planche-fix : pages intérieures).
Mesures : `scrollWidth` = largeur aux 16 vues (1440, 390) ; Playwright (scripts du scratchpad) pour la signature.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | FUSACQ sans « chiffre déclaré » | fait | /etudes-de-cas : « Chiffre déclaré par le cabinet. » sous le chiffre (absent du dist avant, grep). |
| 10 | F1 | Trait d'union du Didone invisible | fait | `@font-face 'D15 Tiret'` (Supreme, unicode-range U+002D, U+00AD, U+2010-2011) en tête de `--f-titre` : le filet horizontal du Didone disparaissait aux grandes tailles. Lisible sur « Rencontrons-nous », « SI-HBEL ». |
| 11 | F1 | Porte en vignette au premier écran | fait | Fenêtre de départ `--h0: min(52svh, --hf)` au 3:4 (avant 240 × 320) : 468 px sur 824 sous l'en-tête à 1440×900 (57 %), 399 px à 1024×768 ; canvas du liseré recalé (`motion/arche.ts`). Sommet sous le h1, sans le toucher. |
| 12 | F1 | Épinglé 50/75 % vide, citation à 100 % | fait | Citation de 0,30 à 0,55 de la course, h1 effacé de 0,25 à 0,50 : à 50 % h1 0,004 / citation 0,80 ; à 75 % citation 1, porte agrandie dans la place libérée. Opacité du h1 en `animation-timeline: scroll(root)` (rendue à 1 hors champ) : supprime le FAIL h1-accueil intermittent (cache de 300 ms du contrôle). |
| 13 | F1 | Bouton contre l'arche, 1024 réduit | fait | 1024-1279 : arche centrée à `100% - 3rem` ; bouton 43→283, arche à 308 (25 px de gouttière). |
| 14 | F1 | Neuf arches vides /etudes-de-cas | fait | `components/Passage.astro` : nature, cédant, lien, repreneur, lieu/année composés en grand (`passages` de `data/voix.ts`, noms repris des textes des données). |
| 15 | F1 | Titres d'/expertises sans signe de lien | fait | Soulignement prune + flèche qui glisse au survol (index et accueil). |
| 16 | F1 | Déroulé recopié (« Les conventions se signent ») | fait | Les cinq temps ne s'affichent plus que sur les fiches qui ont un déroulé d'opération (cession, acquisition, transmission, levée). Reporting, montage, conseil financier : « Ce que couvre la mission » (résumé des données découpé) ; évaluation : « Là où elle intervient » (lignes des déroulés qui citent la valorisation, liées). Livrables et durées : `null` au dossier, rien d'inventé. |
| 2 | F2 | Titres sur le liseré | fait | /expertises : creux 7,5rem, h2 en `--t-l` ; /cabinet « Rencontrons-nous » : creux 8rem, `--t-l` (capture). |
| 3 | F2 | Compartiment bas vide | fait | Cause : `.arche__dedans { height: 100% }` sous un parent à hauteur auto ; `.arche` en flex colonne, intérieur `flex: 1` (planche-fix). |
| 4 | F2 | Arche statique des fiches | fait | Arche plus petite (24rem) qui s'ouvre à l'arrivée (clip-path en plein cintre, 1,2 s, puis le texte) ; ouverte d'emblée sans `html.motion`. |
| 5 | F2 | Solidfog parmi les cessions | fait | Accueil : Omega Group (MBO) remplace Solidfog sous « Cinq entreprises qui ont changé de mains » ; fiches : « Les opérations menées » ; Solidfog lu « Rapprochement » dans sa porte. |
| 17 | F2 | Paragraphe Didone centré dans l'arche | fait | L'arche porte la phrase courte de `lignes` (+ étapes Préparation / Action en petit corps) ; le résumé passe en chapeau du texte courant. |
| 18 | F2 | « Transactions : Nous intervenons… » | fait | Ligne retirée des fiches. |
| 19 | F2 | Cessions en double, article sans lien | fait | Registre filtré des opérations déjà racontées ; « Le cabinet l'a écrit » retiré de /expertises/cession (les ressources n'ont pas d'URL). Gardé ailleurs (seul contenu propre des fiches maigres). Registre non replié sur mobile (dédoublonné, plus court). |
| 20 | F2 | Opérations d'accueil sans lien | fait | Chaque porte est un lien vers son étude : nom souligné + flèche, fond de l'arche teinté au survol et au focus. |
| 21 | F2 | Listes à filets génériques | fait (opérations) | Les cinq opérations en portes (rangée de cinq dès 1280, défilante à accroche en dessous) ; la liste des deux métiers reste en filets. |
| 22 | F2 | Citation étroite à 1024, concurrente du h1 à 390 | fait | 1024-1279 : 1,25rem (≈ 4 mots par ligne au lieu de 2) ; 390 : h1 43 px (avant 34), citation en `--t-m`. |
| 23 | F2 | Adresse en double, pas d'e-mail | fait / non fait | Bureau identique à l'adresse retiré de la liste. E-mail non ajouté : la consigne de construction interdit l'e-mail général (DESIGN.md). |
| 24 | F2 | Formulaire repoussé sur /contact | fait | Dès 1024 : arche (h1, invitation) à gauche, formulaire à droite ; « Nom » à « Société » visibles au premier écran à 1440. |
| 25 | F2 | Avertissement prune dominant, Thierry inconnu | fait | Arche prune retirée ; avertissement en note sous le formulaire ; Thierry Dehout présenté (portrait en arche, nom, rôle, preuve « Thierry Dehout est expert labellisé… »). |
| 6 | F3 | Résultats italiques lus comme témoignages | fait | Romain, précédé de « Issue : » en prune, sans filet. |
| 7 | F3 | Vide h1-arche ; arche ~40 % de la largeur | fait / non fait | Vide comblé (n° 11). Largeur finale inchangée : bornée par la hauteur d'écran et le 3:4 du portrait. |
| 8 | F3 | « Thierry » sans nom | fait | Voir n° 25. |
| 9 | F3 | 5 WARN page-pauvre | non fait | Prévu au cahier ; reporting remonté de 136 à 168 mots (phrase de méthode générique ajoutée au repère, aucun fait). |
| 26 | F3 | Sommet de l'arche contre l'en-tête | fait | `--wf` calculé sur `100svh - en-tête - 4,5rem` (au lieu de 3rem). |
| 27 | F3 | Pied sans mentions légales | non fait | Aucune page de mentions dans le dossier ; pas de lien vers une page inexistante. |

Écarts mesurés : hauteur /etudes-de-cas à 390 = 14 998 px (arches de 17rem avec contenu) ; accueil à 390 = 5 380 px
(portes défilantes au lieu d'une liste). Rien n'est ajouté à `client/a-demander-au-client.md` (e-mail général :
interdit par la consigne, pas une donnée manquante).
