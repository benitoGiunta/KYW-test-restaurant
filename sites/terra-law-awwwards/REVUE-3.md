# Revue awwwards · Terra Law · passe 3

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 8)

Lecture en une ligne de l'idée du site : un trait orange de géomètre et sa borne séparent les repères (adresse, lignes directes, avocats) du contenu, et les blocs viennent s'aligner contre lui.

Scores /10 :
- Design : 7. Système tenu sur les six pages (planches QA et pleines vues cabinet, mentions, rendez-vous) ; marges vides au bureau dans les bandes.
- Usabilité : 8. Tab et Maj+Tab atteignent tout sans focus masqué, à 4 largeurs.
- Créativité : 6,5. Signature cohérente (trait, borne, rideau, 404) ; pages intérieures en listes sobres.
- Contenu : 8. Mots du cabinet, rien d'illustratif, texte identique à la passe 2.
- Technique : 8,5. axe 0 violation, 0 erreur console, 0 lien interne mort sur 6 pages x 4 largeurs.

## Correction annoncée par REVISION-2 vérifiée

| id passe 2 | état | preuve (24/12/2026) |
|---|---|---|
| F1-1 Maj+Tab sous l'en-tête | **tenu** | 6 pages à 1440x900, 1024x700, 390x844 et 320x568 : 1040 arrêts Maj+Tab, 0 masqué, 0 partiel ; 1040 arrêts Tab, tous les éléments atteints, 0 atténué |

- Diff `49b155fbe..5350f9a6c` : trois lignes de `src/styles/site.css` (dont un commentaire) ; texte, `alt` et méta des 6 pages identiques.
- « Build OK » : `QA-revue3.md` (exit 0, 6 pages). Image OG et `DESIGN.md` annoncés inchangés : absents du diff.

## Findings

Aucun F0, F1 ni F2.

### F3 (non bloquants)

- F3-1 : 404 à 390 px, le « H » de « Hors alignement » chevauche le trait (planche `404-site`, m-01) : `src/pages/404.astro`, supprimer le `translate` au téléphone.
- F3-2 : « Langue : français. » répété sur les 8 fiches (`cabinet.astro`).
- F3-3 : Mentions, « Terra Law, SRL » et son numéro figurent deux fois (`mentions.astro:13-14` ; `extra/mentions-390-00.png`).
- F3-4 (repris de la passe 2, CSS concernée inchangée, non remesuré) : à 961-1024 px, l'adresse du premier écran touche « Me Julien Bouillard » et se coupe « 5000 / Namur ».
- F3-5 : rendez-vous, « elle est gratuite ou partiellement gratuite » : antécédent flou.
- F3-6 (repris, non remesuré) : à 320x568, le premier numéro dépasse le bas du premier écran ; conforme dès 360x640.
- F3-7 : mention du pied KYW à 12 px (paquet commun `packages/kyw-footer`, hors périmètre du site).
- F3-8 (nouveau) : accueil à 320 px, « 5 avocats » de la ligne Environnement dépasse le filet de 2 px (texte à droite à 306, ligne à 304 ; `extra/accueil-320.png`) : laisser la ligne passer à la ligne ou réduire l'écart.

## Contrôle métier (jugements)

- `QA-revue3.md` § « Contrôle métier » : aucune ligne ALERTE. « §9 … Expertise » est une situation listée par le cabinet (droit de la construction), seule occurrence du grep § 9 sur `dist/` : conforme.
- Couples avocat ↔ matière, Mentions contre § 7, matières contre la source : vérifiés en passe 2, texte inchangé depuis.
- Aucun montant ; aucun `sessionStorage` ni cookie (le paragraphe vie privée reste exact).
- La photo des toges (`cabinet`) vient du cabinet (`photos/index.json` : « secondaire ; photo du cabinet »).

## Liens externes

- 200 : `avocats.be/deontologie`, `avocats.be/aide-juridique`, les 5 actualités de terra.law, OpenStreetMap.
- `https://kyngroup.be` (pied KYW) : connexion réinitialisée depuis le conteneur, donc **non vérifiable ici** ; lien du paquet commun à tous les sites, à contrôler hors session.

## Ce qui est bien (à ne pas casser)

1. Retour clavier propre : `scroll-margin-top` sur les éléments de `main` et de `.talon`, ramené à 1rem quand l'en-tête n'est plus collant.
2. Lignes directes et adresse en tête, `tel:` partout.
3. Contenu strictement tiré du cabinet et formulaire honnête.
