# Revue legacy · CITALEX · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 11 F3).

Lecture en une ligne de l'idée du site : les deux associées face à la Meuse, sous le logo du cabinet, puis les matières en index sur un champ bleu outremer.

Scores /10 :
- Design 7 : en-tête et planches d'accueil et du cabinet tiennent à 1440 et 390 ; le logo du pied reste très grand (R17).
- Usabilité 8 : appel, adresse et rendez-vous au premier écran mobile (`home/planche.png`, m-01).
- Créativité 5 : l'index outremer porte la page ; les pages intérieures gardent le même gabarit.
- Contenu 8 : l'attribution de matière hors source est corrigée (R15).
- Technique 8 : 21 pages à 1440 et 390, 0 erreur console, 0 requête en échec, 0 débordement, 44 liens internes et leurs ancres sans mort, 0 violation axe grave ou critique ; sloplint 0 FAIL, 0 WARN.

## Vérification de REVISION-2

| id | résultat | preuve |
|---|---|---|
| R15 (F0) | **corrigé** | `dist/.../matieres/droit-commercial-des-societes-et-contrats/` : « Matière préférentielle de Me Dancot (droit des sociétés, droit commercial) et de Me Ledoux (sociétés et personnes morales). » Conforme à `donnees.json` pour les deux avocates ; les 4 autres lignes sont inchangées ; capture à 390 et 1440 sans débordement |

Le commit `5ff546caf` ne modifie que `src/pages/matieres/[slug].astro` dans les sources. `dist/` est à jour par rapport à `src/` et `public/`.

## Contrôles

- Grep déontologie § 9 : 5 occurrences, toutes légitimes (« Garanties », « garanties », « Garantie », « Expertise » dans les listes de matières, « sans pouvoir garantir le résultat espéré » sur la tarification).
- Tarification : 150 € par heure et frais conformes à `site-actuel/textes/tarification.txt`.
- Formulaire : mise en garde de confidentialité présente, aucun envoi (`method="dialog"`, `data-endpoint=""`), pas de téléversement.
- Mentions : BCE 0740.510.173, barreau de Namur, Ordres, responsable du traitement. Aucun e-mail ni TVA au dossier.
- noindex, mention maquette et logo KYW sur les 21 pages.
- La violation `color-contrast` et la 404 « restaurants namurois » de `QA-revue3.md` viennent de la 404 racine de `dist/` servie par `serve.mjs`. La 404 du site (`404.html`, routée par `vercel.json`) n'a que les deux violations modérées de R8.

## Findings

Aucun F0, F1 ni F2.

### F3 (nouveau)

- **R20 · F3 · vie privée · polices et `/mentions/`** : les polices sont chargées depuis `fonts.googleapis.com` / `fonts.gstatic.com`, ce qui transmet l'adresse IP du visiteur à Google ; « Vos données » n'en dit rien. Correction : servir les polices depuis le site.

### F3 (restants des passes 1 et 2, hors périmètre des révisions)

- **R8** : axe modéré `landmark-no-duplicate-contentinfo` (42 relevés, 21 pages x 2 largeurs) et `region` (21 relevés à 390).
- **R9** : « et de la personne » au lieu de « et/ou de la personne ».
- **R10** : le lien « code de déontologie » mène à la racine d'avocats.be.
- **R12** : JSON-LD sans `openingHoursSpecification` (21 pages).
- **R13** : `/avocates/` se termine par la photo de Me Dancot à son bureau.
- **R14** : à 390 px, l'option longue du formulaire est tronquée (source inchangée, non recapturée).
- **R16** : la ligne « Matière préférentielle » a un interligne gonflé par les liens à `min-height: 44px` ; la phrase plus longue de R15 fait 114 px pour trois lignes à 390, 88 px pour deux à 1440.
- **R17** : logo du pied très grand (`home/planche.png`, m-05).
- **R18** : l'alt de la photo du muret nomme Me Ledoux avant Me Dancot, alors que Me Dancot est à gauche.
- **R19** : note des vacances scolaires et mention sur les données en 14 px (source inchangée).

## Ce qui est bien

1. Le logo du cabinet, lisible sur fond clair comme sur fond sombre, rend le site reconnaissable.
2. La ligne de matière préférentielle reprend désormais les seules matières de l'annuaire, personne par personne.
3. Tenue technique sur les 21 pages : ni débordement, ni erreur, ni lien mort.
