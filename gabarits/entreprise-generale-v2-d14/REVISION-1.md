# REVISION-1 · entreprise-generale-v2-d14 (après JURY-1, A_REVISER 6,65)

Build OK. `controle-gabarit` : **0 FAIL**, 23 WARN (page-pauvre 14, cliche-metier 8, phrases-copiees-accueil 1) → `qa/controle-revision.json`.
Un passage intermédiaire avait 6 FAIL contraste (étiquette `.etape` en `--c-texte` sur la nouvelle section claire) : corrigé en redéfinissant `--c-texte` dans `.section--claire`.
Mesures : script Playwright (scratchpad `entreprise-generale-v2-r1/mesure.mjs`), 0 erreur console, aucun débordement (scrollWidth = largeur).

## F1
1. **Étiquette « avant travaux »**, fait. `moment()` (situations.ts) lit d'abord le sujet (« Avant travaux… »), puis la phase. Fiche batiment-en-pierre : « 1/3 · avant travaux », résumé « 3 photos : 1 avant travaux, 2 pendant le chantier ». Service rénovation : « Avant travaux ».
2. **largeur_max non tenue (combles)**, fait. `maxDe()` est maintenant borné par `largeur_max` d'actifs.json (fiches, services, réalisations, PhotoLegendee). Mesure à 1440 : renovation-05 et -02 à 200 px, renovation-01 et -03 à 360 px ; transformation-01 à 500 px (index), 407 (fiche). Corrige aussi le F3 transformation-01/-03.
3. **Réalisations**, fait. Les neuf chantiers sont tous affichés en grandes images (2 colonnes, 605 px à 1440, bornées par largeur_max), avec titre, une description et les services liés. La phrase « Je cherche […] » fait passer le type choisi en tête (`.reponses-ordonnees`, ordre CSS). Le tableau « d'un coup d'œil » est supprimé, tout comme la description en double et le filtre en double (liens-reponses). Cela règle aussi le F2 « décrits deux fois » et le F3 « vide à droite ».
4. **Accueil, réponse au pli**, fait. Dès 1024 px, colonne `.apercu` à droite de la phrase : photo de la réponse choisie et « Notre réponse : <service> ». Elle bascule avec le choix (mêmes `data-groupe/data-reponse`). La phrase passe à 8,2vw (118 px à 1440), les coupures restent identiques car `max-width` est en em. Mesure : aperçu 400×414 à y 251 (1440) et 400×372 à y 175 (1024), bouton à y 546 / 430. Sous 1024 et sans JS, l'aperçu est masqué (le lien « Notre réponse » mobile reste). `apercu.png` recopié.
5. **Lignes tautologiques**, fait. Sur les services, « J'ai X : x. » est remplacé par l'inclus réel suivi de « en photo : <sujet> » quand une photo le montre. « Compris dans « … » » est supprimé (sans photo d'inclus, la tête montre la photo du service).
6. **Récit de chantier et légendes**, fait. La fiche n'a plus la phrase à trou : titre simple, puis trois lignes « À faire » (type + services, lus dans les données), « Le travail » (texte du client), « À la fin » (sujet de la dernière photo finie, sinon « pas encore en photo »). Aucun fait inventé. Légendes raccourcies (`court()` : avant « ; », coupure à la dernière virgule avant 60 signes) ; le sujet complet reste dans l'alt.

## F2
- Vignette de 120 px sous la phrase (services), **fait** : grande photo de l'inclus choisi à droite de la phrase (440 px au plus, bornée par largeur_max), photo du service à défaut. Mesure : 440×379 à 1440, 357 px à 390.
- Entrée sans photo dans « Vu sur N chantiers », **fait** : deux photos par chantier (celles du service, sinon les premières du chantier). Plus de coupe globale à 4.
- Photo seule sur une demi-rangée, **fait** : `.rang-photos > li:only-child` en pleine base (bornée par --max).
- Entreprise sans visage, **non fait** : aucune photo d'équipe au dossier (consigne 9 : aucun visage). Composer l'équipe en grande typographie aurait été une refonte de la réponse « qui ». Reporté.
- Extrait BCE, **fait** : services et entreprise affichent une ligne « Inscrite à la BCE depuis 2010 », le détail est replié (`details.bce`). Les capacités sans service ne sont plus en liste principale (repliées), et la mention de capacité BCE est retirée des fiches.
- 404, bande prune, **fait** : `body` en flex colonne `min-height: 100dvh`, `main` extensible. Mesure : pied à 837 + 63 = 900 px.
- 390, coupures « J'ai / une terrasse / ou des / abords », **non fait** (budget ; la hauteur non réservée est un choix noté en phase 2).
- Fonds prune uniformes, **fait** : section claire (#FBF0F5, texte lie-de-vin) pour « Tout ce que nous faisons » (accueil) et « Vu sur N chantiers » (services).
- Chevron et soulignement hors accueil, « Ici : », **fait** sur les fiches (titre simple). Conservé sur index, services, entreprise et zone, où le choix change le contenu.
- Titres sur ce que prouvent les photos, **fait en partie** : les inclus photographiés passent en tête de la phrase (toiture : l'EPDM sans photo n'ouvre plus la page). Construction neuve s'ouvre sur « un terrain à niveler », désormais montré par une photo de terrassement. « Une maison à construire » n'est pas un inclus du client.
- Zone sans carte, **non fait** : tracé à dessiner (budget). À reprendre en finition.

## F3
- « Services » actif sur les pages service et « Réalisations » sur les fiches, **fait** (`aria-current="true"`, CSS `[aria-current]`).
- « Le même genre chez vous ? », **fait** : « Un projet chez vous ? » et liste titrée « Autres chantiers : rénovation ».
- « et le service où vous les retrouvez », **fait** : « Les capacités reconnues au registre, en face du service qui les emploie » ; seules les capacités ayant un service sont listées.
- Majuscules de la zone, **fait** (zone et accueil).
- Liste inerte soulignée et doublon « J'ai… » sur l'accueil, **non fait** (consigne 16 : liens d'ancre des cinq réponses).
- Textes secondaires à 15-16 px, **non fait** : `--t-petit` vaut déjà 15 px.
- 13 pages sous 250 mots, WARN maintenu sans gonfler (14 désormais : l'index a perdu le tableau).

## Reste pour la passe suivante
Carte de zone, équipe en typographie, coupures 390 au choix, WARN phrases-copiees-accueil (inclus du service intérieur, aussi listés dans la réponse de l'accueil).
