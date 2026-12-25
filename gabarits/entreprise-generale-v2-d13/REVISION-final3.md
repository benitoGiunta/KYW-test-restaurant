# Révision finale 3 · entreprise-generale-v2-d13 (25/12/2026)

Entrée : `JURY-final3.md` (verdict calculé, 25 corrections), `jury/final2/PREUVES.md`, `CRITIQUE.md`. Port 6344.
Mesures : `<scratchpad>/entreprise-generale-v2-d13r3/m.mjs` (accueil, 4 tailles), `m2.mjs` (en-tête, fiches 1440, parcours 390 jusqu'au récapitulatif).
Fin : rebuild (`pnpm build:site`), `controle-gabarit` → **0 FAIL**, 19 WARN (page-pauvre 16, cliche-metier 3), `qa/controle-revision.json`. `apercu.png` recopié (haut de l'accueil changé).

| # | Niv. | Correction | Statut | Preuve / pourquoi |
|---|---|---|---|---|
| 1 | F0 | neuf-01 dans « Des ouvrages terminés » | fait | `VUES_FINIES` : neuf-01 retirée, sanitaire-04 (phase fini) ajoutée ; vitrine du dist = annexe-05, exterieur-04, garage-piscine-08, sanitaire-04, terrasse-01 (toutes `fini`). neuf-01 ne reste dans l'accueil que dans la série de l'encart « Construction neuve » (q2-q6), sans titre « terminé ». |
| 2 | F1 | encart ≤ 360 px | fait | colonne `360px` + `max-width: 360px` ; mesuré 360×270 à 1440 (avant 500×375, mesure du jury 552×414), 360×240 à 768, 357×160 à 390 ; `sizes` ramené à 360px. |
| 3 | F2 | « Après » sur transformation-03 | fait | libellé « État actuel » (accueil et fiche) ; grep dist : 0 « Après » affiché. |
| 4 | F3 | « les équipes » | fait | « d’où part l’équipe » (/zone/). |
| 5 | F3 | même bâtiment Rénovation/Toiture ; même arche q2/q3 | non fait | les deux tuiles montrent deux états distincts de la seule rénovation documentée ; aucune autre photo de toiture au dossier. |
| 6 | F3 | « Autre » vide aussi grand que les tuiles | fait | « Autre » sur 2/12 à partir de 640 px (capture apercu.png) ; à 390, hauteur 3 rem : bas des options 833 < 844 (avant 857). |
| 7 | F3 | vignettes isolées (combles, Pendant) | partiel | « Pendant » seul passe sur toute la mesure (21:9, 1280 px à 1440) ; les deux vignettes 200 px des combles restent (largeur_max 200). |
| 8 | F3 | envoi simulé | non fait | branchement réel hors maquette (inchangé). |
| 9 | F1 | question 1 coupée au premier écran | fait | grille 4 + 3 dès 640 px, photo à `clamp(80px, min(17svh, 13vw), 170px)`, h1 sur une ligne : bas des 7 réponses + libellés 824 px à 1440×900 (avant 1081), 657 à 768×1024 (avant 1306), 833 à 390×844. |
| 10 | F1 | maison en brique dans « terminés » ; tête de fiche la plus aboutie | fait | #1 + `COUVERTURES` : maison en brique ouvre sur neuf-01 (façade et baie cintrée posées, légende sans « terminé ») au lieu de neuf-05 (échafaudages) ; combles sur renovation-01. |
| 11 | F1 | récits des fiches (commune, année, durée…) | non fait | données `null` au dossier (realisations sans lieu/année/durée) ; déjà demandées dans `client/a-demander-au-client.md` (points 1, 18 et d04). Rien inventé : page-pauvre reste en WARN (127-172 mots). |
| 12 | F2 | rangées des fiches sur toute la mesure | fait | ≥ 1280 : colonne photo = largeur utile (600/700 px), texte élargi (641 px au lieu d'un vide) ; paire avant/état actuel en tête sur 1008 px et texte dessous (avant : texte 233 px) ; photos plafonnées centrées dans galeries et étapes (combles : 420+600 centré). |
| 13 | F2 | accueil : texte minuscule, FAQ étroite, vides | fait (partiel) | `--t-texte` monte à 20 px à 1440 ; FAQ 64 rem (au lieu de 52) ; sections à 5 u (au lieu de 6). Pas de recomposition plus large des preuves. |
| 14 | F2 | avant/après plus grand, même cadrage | partiel | fiche : la paire passe en tête sur toute sa largeur utile ; accueil inchangé : les deux vues ont `largeur_max` 500 (consigne du cahier), recadrage sur le même pignon non vérifiable sans original plus large. |
| 15 | F2 | photos ternes | fait (tête) | combles : tête renovation-01 (luminance moyenne 107) au lieu de renovation-03 (76). Grange et terrasse inchangées (luminance 102-120, pas de version redressée faite). |
| 16 | F2 | « Quels travaux ? » triple | fait | réservé au formulaire ; réalisations : h1 « Filtrer les chantiers » ; services : « Nos six types de travaux ». grep : 0 hors légende de la demande. |
| 17 | F2 | nom d'en-tête coupé à 390/360 | fait | `nowrap` + boutons compactés : nom sur une ligne (h 18 px) à 390 et 360, sans chevauchement (nom → 152 px, actions dès 208 / 178 px), scrollWidth = largeur. |
| 18 | F2 | métier en surtitre minuscule | fait | accroche « Entreprise générale à Malonne » (le nom reste dans l'en-tête et le title), `--t-m` ivoire : 20,8 px sur une ligne à 1440, une ligne à 360 (avant 14 px, deux lignes). |
| 19 | F2 | portrait du fondateur, engagements | non fait | aucune photo de visage au dossier (demandée, point 4 et 16) ; pas de pratiques vérifiables au dossier pour remplacer les engagements (et page à 97 mots sans eux, leçon d12). |
| 20 | F2 | carte de zone | non fait | `zone.rayon_km` et `siege` à `null`, communes = provinces ; carte de rayon impossible sans inventer (demandé, point 7 et 18). |
| 21 | F2 | « · modifier » du récapitulatif | fait | ligne en grille, « modifier » dans sa colonne à droite, sans point médian, 28 px de haut, 15 px gras (capture 390 dans le scratchpad). |
| 22 | F3 | confirmation longue | non fait | coût (composant du socle). |
| 23 | F3 | libellés de la jauge illisibles | fait | 16 px gras (au lieu de 14 px). |
| 24 | F3 | carte orpheline à 768 | fait | étendue sur les deux colonnes. |
| 25 | F3 | horaires justifiés | fait | `.horaires__liste div { justify-content: center }`. |

Bilan : 17 faites (dont 2 partielles comptées faites : 13, 15), 8 non faites ou partielles (5, 7, 8, 11, 14, 19, 20, 22).
