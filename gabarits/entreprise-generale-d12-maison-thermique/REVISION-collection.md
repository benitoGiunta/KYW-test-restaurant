# Révision finale (revue de collection) · d12-maison-thermique

Entrée : section « d12-maison-thermique » de `data/portfolio-entreprise-generale/REVUE-COLLECTION.md` (1 F1, 2 F2)
et défauts communs n° 3 et 5. Défaut commun n° 2 (engagements) : sans objet, la revue exclut d12. Défaut n° 4 :
srcset déjà en place depuis la révision 2.
Rebuild final : `scripts/q.sh d12-revf-build5 pnpm build`, exit 0, 6 pages. Captures ciblées dans le scratchpad de la
session (`d12rf/shots/`, serveur dist 4542-4571, arrêté), 0 erreur console.

| # | Correction | État | Preuve |
|---|---|---|---|
| 1 | F1 · design · ouverture jumelle de d01/d09 | **fait** | voir ci-dessous |
| 2 | F2 · créativité · 4 rectangles superposés à 4 postes | **fait** | contour unique mesuré |
| 3 | F2 · design · TVA (colonne flottante) et Réalisations (7 fiches identiques) | **fait** | mesures + captures |
| C3 | Défaut commun 3 · signature dans les pages intérieures | **fait** | têtes /postes/, /tva-et-demarches/, /realisations/ |
| C5 | Défaut commun 5 · débordement à 320 px | **fait** | scrollWidth 331 → 320 |

## 1. Ouverture (F1)
Dans le système (jetons, coupe, verbe « envelopper ») : la classe `.aplat` redéfinit les jetons sur un aplat minium
#E0301E plein écran ; la coupe passe en trait clair (#FBF4F1), le crayon en encre (#2E0B06), l'intérieur se teinte de blanc.
- La question tient sur une ligne au-dessus (`white-space: nowrap` dès 64rem) : mesuré à 1440, h1 = 60 px pour une
  ligne de 60 px.
- La coupe est centrée en grand (729 × 548 à 1440 × 900 ; bas du pied à 882 px, tout tient dans l'écran).
- Les 4 postes sont des pastilles cliquables posées sur le dessin, chacune à son endroit (`Coupe numeros` : fieldset
  `.marques`, une vraie case à cocher par pastille, `data-poste-case`) ; le nom du poste est à côté de la pastille à
  partir de 64rem, et sous 64rem une légende 2 × 2 (`label for`) le porte. Vérifié : clic sur la légende « Murs » à 390
  et 320 → case cochée.
- Compte et bouton devis en pied. La colonne de cases de droite est supprimée (`CasesPostes` ne sert plus qu'au formulaire).
- Contrôle demandé (320 px) : `planche-320.png` (d01, d09, d12) ; d12 est le seul aplat rouge plein écran, pastilles
  blanches sur coupe claire. Mobile 390 : titre, coupe, légende, compte et bouton tiennent dans 390 × 844 (pied à 715 px).
- Piège traité : la classe `.pastille` était déjà prise par le compteur de l'en-tête (fond encre, mono) ; les pastilles
  de la coupe s'appellent `.marque`.

## 2. Enveloppe unique (F2)
`Coupe.astro` : nouveau chemin `enveloppe` (toit, mur gauche, dalle, annexe, acrotère, d'un seul tenant), groupe
`[data-enveloppe]` tracé par `tracer()` quand le choix passe à 4 (`postes.ts`) ; les quatre contours s'effacent en CSS
(`.enveloppe-fermee .trace[data-trace]`, après le dernier trait). Mesuré : à 4 postes, opacité enveloppe 1, contour
« murs » 0 ; retour à 3 postes : enveloppe 0, contours 1. Repli sans JS par `:has` (quatre cases cochées).
`d-hero-4.png` : un seul contour encre autour de la maison, sans jonction.

## 3. Pages intérieures (F2)
- TVA et démarches : texte calé sur le titre et lien collé (`.demarche__texte` `align-content: start`) : mesuré
  h2 524 / texte 529, écart texte-lien 11 px (170 px avant). Les mini-coupes tracent en rouge les postes concernés
  (`fixe=` au lieu de `repere=` : trait minium plein ; quatre postes → l'enveloppe unique).
- Réalisations : une fiche large toutes les trois (`chantier--large`, n° 3 et 6) : photo 16:9 en bandeau avec les vignettes
  en colonne à sa hauteur (mesuré 535 / 535 px), coupe agrandie à côté du texte ; les mini-coupes tracent en rouge les
  postes de la fiche (`fixe={r.postes}`).

## Défauts communs
- C3 : les têtes de /postes/, /tva-et-demarches/ et /realisations/ passent sur l'aplat minium avec la petite coupe et son
  enveloppe tracée (`.tete-aplat`, `<Coupe class="coupe--tete" fixe={['enveloppe']} />`).
- C5 : à 320 px, le repère des pas du formulaire (`.parcours`) débordait de 11 px : libellé sous le numéro sous 34rem.
  Mesuré scrollWidth = largeur sur accueil, /postes/, /tva-et-demarches/, /realisations/ à 390 et 320.

## Non fait
- F3 du jury 3 (mini-coupe mobile en pastille, méta de /postes/, nav courante au survol, lazy 480) : hors liste de la revue.
- `og.jpg` et `apercu.png` montrent l'ancienne ouverture : à refaire par l'agent captures (clôture).
