# Revue raw-skills · Novobel · passe 2

Verdict : PUBLIABLE (F0 : 0, F1 : 0, F2 : 1, F3 : 8)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le logo de Novobel (volumes pliés, escalier jaune) devient le système graphique d'un entrepreneur de Namur.

Hors périmètre, toujours à trancher par la session mère : Novobel n'est pas un restaurant (`donnees.json`, « positionnement »).

## Vérification de REVISION-1

Preuves : planches de `QA-revue2.md` (accueil, métier) et passe ciblée (6 pages x 320, 360, 375, 390, 768, 1024, 1440 ; axe à 390 et 1440 ; Tab ; mouvement réduit). `dist/` est postérieur à `src/`.

| id | état | preuve |
|---|---|---|
| R-01 débordement | corrigé | `scrollWidth` égal à la largeur sur les 42 mesures |
| R-02 photo d'accueil | corrigé | table et fauteuils visibles à 390, 768, 1024, 1440 et 844×390 |
| R-03 focus en-tête | corrigé | contour rgb(31,31,31) sur les 7 cibles de l'en-tête |
| T-04 famille | corrigé | « Une approche familiale à Namur », « Les administrateurs » |
| T-05 organisation inventée | corrigé | texte servi des 6 pages : aucune des formules relevées |
| T-06 photos de stock | corrigé | légende sur 01, 03, 05, 12, 14 ; alt conformes aux `sujet` de `photos/index.json` (08 et 09 non signalées comme stock) |
| R-07 h1 à 1024 | corrigé | « Construction / et rénovation / à Namur », 3 lignes |
| R-08 plan de contact | partiel | marche masquée et « Schéma » présent, mais le nom de rue reste coupé (R-12) |
| R-09 en-tête mobile | corrigé | `position: static` sous 768, navigation sans débordement (280/280 à 320) |
| T-10 titres | corrigé | nouveaux titres en place, case « Ouvrage » absente |
| T-11 répétition | corrigé | h2 « Nous gérons aussi votre projet » |

## Scores

- Design 7,5/10 : système cohérent, photo d'accueil désormais lisible (captures 390 à 1440).
- Usabilité 8/10 : aucun débordement, focus visible, liens internes en 200 ; l'appel du hero passe sous le pli sur mobile.
- Créativité 6,5/10 : coupe d'immeuble et marche justes ; cube décoratif, inchangé.
- Contenu 7/10 : faits conformes au dossier, affirmations ajoutées retirées ; section « Gestion de projet » sans texte.
- Technique 8,5/10 : 0 erreur console, 0 requête en échec, 0 violation axe (6 pages, 390 et 1440), CLS 0 et LCP mobile 0,9 s (QA), aucun contenu masqué en mouvement réduit.

## Findings

### F2 (mineur)

1. **R-12 · Nom de rue coupé par la pastille « 14 » sur le plan de contact.** À 320 on lit « RUE EMILE CUVEL », à 360 « RUE EMILE CUVELIE » ; à 390 le R touche la pastille. `src/styles/site.css:170-171` (`.plan__rue`, `.plan__ilot`). L'adresse complète reste lisible au-dessus. Correction : sous 48rem, remonter ou décaler `.plan__ilot`, ou réduire le `padding-left` de `.plan__rue` ; vérifier à 320, 360, 390.

### F3 (finition)

2. « Appeler Novobel » du hero sous le pli : bas à 905 px pour 844 (390×844), 842 pour 700 (320), 598 pour 390 (844×390). Effet en partie de R-02 ; le bouton « Appeler » de l'en-tête reste visible.
3. Plan à 1440 : la marche jaune traverse la bande de la rue juste sous le nom, sans le barrer (`site.css:173`).
4. Métier : la section « Gestion de projet » n'a qu'un titre et une photo ; « aussi » tombe à plat (`metier.astro`).
5. Mobile : « une » (Projets) et « Une » (La maison) seuls sur leur ligne dans le h1 à 390.
6. La maison : petit cube (libellés d'environ 14 px) dans un grand vide à 1440.
7. Surtitre au-dessus de presque chaque titre et numéros 01 à 04 décoratifs.
8. `twitter:card` absent des pages (audit).
9. `08-site` (736×552) recadrée en 4/5 : peu de marge en densité 2.

Non retenus : « color-contrast » de la 404 du QA (404 brute du serveur ; `404.html` du site : 0 violation) ; « lien d'évitement en premier : non » (le premier Tab atteint « Aller au contenu ») ; robots.txt et sitemap (faux positifs sous `base`).

## Ce qui est bien

1. La coupe d'immeuble de la page Projets, lisible de 390 à 1440.
2. La charte tirée du logo tenue sur les six pages, avec un focus net sur fond clair comme sur fond sombre.
3. Contact : téléphone en grand, `tel:`, `mailto:`, itinéraire ; noindex, mention, logo KYW et JSON-LD partout, sans horaire ni avis inventé.
