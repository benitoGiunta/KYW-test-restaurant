# Revue legacy · CITALEX · passe 2

Verdict : BLOQUANT (1 F0, 0 F1, 0 F2, 10 F3). Le F0 se corrige en une ligne ; sans lui, le site est publiable.

Lecture en une ligne de l'idée du site : les deux associées face à la Meuse, sous le logo du cabinet, puis les matières en index sur un champ bleu outremer.

Scores /10 :
- Design 7 : le logo du client est revenu en en-tête et en pied, la bande photo en double a disparu ; le logo du pied est très grand (350 px sur 390).
- Usabilité 8 : appel et adresse au premier écran mobile, « Écrire » mène au formulaire (haut du bloc à 160 px), les matières renvoient aux fiches.
- Créativité 5 : l'index outremer tient la page ; les pages intérieures gardent le même gabarit.
- Contenu 7 : une attribution de matière dépasse la source (R15) ; R1 et R7 sont justes.
- Technique 8 : 0 erreur console, 0 lien ni ancre morts (44 liens), 0 débordement sur 21 pages à 1440/1024/768/390/320, plus aucune violation axe « serious ».

## Vérification de REVISION-1

| id | résultat | preuve |
|---|---|---|
| R1 | corrigé | phrase avec proposition principale, conforme à `liquidation-de-societes.txt` |
| R2 | corrigé | logo en en-tête (116 px, en-tête 73 px) et en pied ; favicon SVG à l'arc bleu |
| R3 | corrigé | axe complet 21 pages à 1440 et 390 : plus de `label-content-name-mismatch` |
| R4 | corrigé | accueil sans panorama ; `/citalex/` : muret sans têtes coupées à 390, 1440 et 1920 (`.shots-citalex-r2/`) |
| R5 | **corrigé à moitié** | 5 pages avec ligne et liens vers `#dancot` / `#ledoux` ; la page commercial dépasse la source (R15) |
| R6 | corrigé | `/contact/` : « Écrire » → `#formulaire` ; « Prendre rendez-vous » ailleurs |
| R7 | corrigé | « … ou une société en difficulté » |

Autres mesures : grep déontologie § 9, 5 occurrences légitimes (« Expertise », « Garantie(s) », « garantir ») ; noindex, mention et logo KYW sur 21 pages ; LCP/CLS mobile bridés (CPU x4) : accueil 716 ms / 0,037, cabinet 688 ms / 0, droit familial 664 ms / 0, contact 628 ms / 0. La violation `color-contrast` de `QA-revue2.md` vient de la 404 racine de `dist/` (réponse de `serve.mjs`), pas de `404.html` du site. Sloplint non relancé à cette passe (la révision annonce 0 FAIL).

## Findings

### F0

- **R15 · F0 · deontologie · `src/pages/matieres/[slug].astro` (entrée `droit-commercial-des-societes-et-contrats`)** : la page « Droit commercial, des sociétés et contrats » affiche « Matière préférentielle de Me Dancot et de Me Ledoux. ». Pour Me Ledoux, l'annuaire (`dossier.md` l. 22, `donnees.json`) ne cite que « Sociétés et personnes morales » : ni droit commercial ni contrats ; sa page sur le site du cabinet n'en liste aucune. La recommandation R5 de la passe 1 (« sociétés : les deux ») ne valait que pour les sociétés. Correction : préciser comme pour le bail, par exemple « Matière préférentielle de Me Dancot (droit des sociétés, droit commercial) et de Me Ledoux (sociétés et personnes morales). »

### F3 (nouveaux)

- **R16 · F3 · mise en page · ligne « Matière préférentielle »** : les liens `.lien` sont en `inline-flex` avec `min-height: 44px` dans une phrase ; à 390 px le paragraphe de 17 px fait 88 px pour deux lignes, avec un grand blanc avant « Me Ledoux » (`.shots-citalex-r2/planche.png`). Correction : lien en ligne avec zone tactile par `padding-block`.
- **R17 · F3 · `footer .pied__mot img`** : logo de 350 px à 390 px et 352 px à 1440 px, il domine le pied ; le fichier (482 px) est agrandi sur écran dense. Correction : environ 220 px de large.
- **R18 · F3 · alt de la photo du muret** : « Me Géraldine Ledoux et Me Véronique Dancot » alors que Me Dancot est à gauche (portraits `02` et `03`). Correction : inverser l'ordre.
- **R19 · F3 · lisibilité** : note des vacances scolaires et mention sur les données (contact) en 14 px (déontologie § 8 : 17 px pour le corps). Correction : 16 à 17 px.

### F3 (restants de la passe 1, hors périmètre de la révision)

- **R8** : axe modéré `landmark-no-duplicate-contentinfo` (`.pied`) et `region` (`.barre`) sur les 21 pages.
- **R9** : `site.ts:54` « et de la personne » au lieu de « et/ou de la personne ».
- **R10** : le lien « code de déontologie » mène à la racine d'avocats.be.
- **R12** : JSON-LD sans `openingHoursSpecification`.
- **R13** : `/avocates/` se termine toujours par la photo de Me Dancot à son bureau.
- **R14** : à 390 px, l'option « Demande d'informations ou de rendez-vous » est tronquée.

(R11 est réglé.)

## Ce qui est bien

1. Le logo du cabinet, lisible sur fond clair comme sur fond sombre, rend le site reconnaissable.
2. La ligne de matière préférentielle n'apparaît que sur les pages concernées, avec la précision « baux » sur la page immobilier.
3. Tenue technique sur les 21 pages : ni débordement, ni erreur, ni lien mort, ni cible sous 24 px.
