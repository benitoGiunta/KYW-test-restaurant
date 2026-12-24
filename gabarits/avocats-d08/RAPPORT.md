# avocats-d08 « Encre lente » · rapport

**Concept** : une question réelle du cabinet, coupée par la ligne d'encre ; la réponse s'écrit sous la ligne.

## Placeholders (liste complète : export `placeholders` de `src/data/site.ts`)
- Rendez-vous : étapes et documents à apporter, marqués « exemple » à l'écran.
- Non prouvés et omis : année de fondation, langues, titres, e-mails individuels, numéro d'urgence, certaines
  publications, une inscription et une photo d'avocat.

## Ce qui manque
Numéro d'urgence, délai de rendez-vous, indemnité de procédure, aide juridique (absents du dossier, non affichés).

## QA (phase 3)
Corrigé : titres h1/h2 dupliqués (copie décorative sortie du titre) ; `engine.css` jamais importé, donc rideau de
transition non positionné et curseur dans le flux (débordement horizontal) ; bandeau rogné à 1280 px ; tirets
demi-cadratin des horaires ; titres de page > 70 caractères ; contraste du pied KYW.
Résultat : audit 0 FAIL (WARN restants : phrases répétées « Au cabinet, pour ce sujet », voulues), 0 erreur console,
pas de débordement à 1440 / 1280 / 390, aller-retour ClientRouter avec pins recréés.
Mesures de l'agent captures (avant ces corrections) : LCP mobile 832 à 860 ms, CLS 0, axe sans violation sur les
pages du gabarit, 0 focus invisible. Pas de relance complète de ces mesures depuis ; capture ciblée de la page
matière entreprises : axe 0 violation.

## Leçons structurelles
- Une signature à deux calques : seul un calque dans le titre, la copie `aria-hidden` à côté.
- Un gabarit qui n'importe pas `engine.css` doit reprendre ses règles structurelles (`#curtain`, `#cursor`, `#gl`)
  ou retirer ces nœuds.
