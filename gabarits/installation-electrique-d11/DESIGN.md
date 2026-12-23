# d11 · « Caché, montré » (gabarit installation électrique, client Dyvelec)

## Concept Card
- Idée : en habitat soigné, on paie pour ce qu'on ne verra jamais (câblage, tableau domotique) autant que pour ce qu'on voit. Le site montre les deux côte à côte sans prétendre qu'ils viennent du même chantier.
- Métaphore : la coupe d'un mur fini. D'un côté les gaines, de l'autre l'enduit et l'applique.
- Signature (S5) : écran partagé, frontière déplaçable (glisser, curseur, clavier). Verbe : dévoiler.
- Émotion : respect pour un travail qu'on ne voit pas d'habitude. Ambiance : raffinée, sincère, tactile.
- Conversion : un lien par photo vers sa fiche, puis « Parler de mon projet » ; devis permanent dans l'en-tête.
- Étalon : fontini.com (deux moitiés de matières opposées, calme) ; métier : dinesen (triptyque en lumière rasante), modelec (appareillage en vitrine).

## Système
- Palette : lin `#EDE7DA` (fond), encre `#29241F` (texte), laiton `#765626` (accent : poignée, focus, liens, 5,3:1 sur lin),
  gris câble `#9A9993` (filets seulement, jamais de texte), vert gaine `#3C5A48` (champ d'une section, texte lin 6,4:1).
  Lin justifié par les sections calmes (l'enduit) ; aucun terracotta.
- Typo (Fontshare, auto-hébergées) : Erode 400 et 600 italique (titres, tracking -0.01em), Switzer 400 (texte, légendes, 0.01em).
  L'italique 600 ne sert qu'au second terme « ce qu'on montre ».
- Grille : 12 colonnes, gouttière fluide ; texte sur 5 colonnes de la moitié claire ; finitions en 3 colonnes.
- Forme : radius 0 partout, sauf la poignée (ronde).
- Imagerie : paires câblage / rendu de chantiers distincts, légendées « Deux chantiers différents ».
- Texture : grain de lin 5 % sur les sections claires.
- Motion (phase 2) : la frontière part du bord gauche et s'arrête au centre ; poignée qui respire (±2 px) sur la paire 1 ;
  frontière qui suit le curseur sur les paires 2 et 3 ; lumière rasante au survol du triptyque ; reduced motion : frontière fixe,
  déplaçable au clavier.

## Composant `Partage` (la signature, partout)
Deux modes, même frontière, même poignée laiton, même clavier (←/→ ou ↑/↓, Début, Fin ; `role="slider"`) :
- `paire` : deux photos superposées (calques de 70 % ancrés à gauche et à droite), `clip-path: inset()` piloté par `--f`
  (0.30 à 0.70) ; mobile : haut / bas. Toujours légendée « Deux chantiers différents », un lien par photo.
- `volet` (fiches et pages sans paire) : la photo à gauche, l'enduit (titre) à droite, la frontière change la largeur
  des deux colonnes. Aucun avant / après, aucune paire sur les fiches.
`data-partage`, `data-mode`, `data-axe` : points d'accroche de la phase 2 (entrée, suivi du curseur, Draggable).

## Wireframes

```
ACCUEIL, premier écran (82vh + bande)          390 px
┌────────────────┬────────────────┐            [titre]
│ tableau        │ suspensions    │            ┌──────────┐
│ domotique     (o)               │            │ caché    │
│ (caché)        │ (montré)       │            ├───(o)────┤
├────────────────┴────────────────┤            │ montré   │
│ Ce qu'on cache, ce qu'on montre.│            └──────────┘
│ Deux chantiers différents · 2 liens         légende, liens, devis
└─────────────────────────────────┘
Paires 2 et 3 : même écran (rack / spots, tableau / ruban), légende + 2 liens + « Parler de mon projet »
Domotique   : [titre 4 col] [liste des 4 systèmes et de ce qu'on y fait 7 col]
Finitions   : [Éclairage][Appareillage][Intégration]  photo en lumière rasante, mot serif centré
Projet      : [texte 5 col] [formulaire 6 col]
Garanties   : bloc fileté 2 colonnes : certifications « à confirmer » + garantie | RGIE en 3 étapes + 18 mois
Questions   : accordéon (6 questions réelles)
Pied        : coordonnées, puis KywFooter clair

PAGE INTÉRIEURE          FICHE (volet)
┌──── paire 64vh ────┐   ┌─────────┬─────────┐
└────────────────────┘   │ photo  (o) titre  │
[h1] [chapô] [devis]     │         │ posé    │
sections propres         └─────────┴─────────┘
                         autres photos, projet
```

Routes : `/`, `/domotique/`, `/eclairage/`, `/services/` (les 14 services, forfaits, bornes : offre complète),
`/realisations/` + 12 fiches, `/projet/` (avec architecte), `/devis/` (contact et devis), `/faq/`, `/certifications/`,
`/zone/`, `/conformite/`, `/404`.

## Test de généricité
Sans le nom, il reste le vrai tableau domotique du client à côté de ses vraies finitions : seul le poseur possède les deux.
Écartés : maison connectée générique, logos de marques comme preuve, « sécurité, qualité, professionnalisme ».
