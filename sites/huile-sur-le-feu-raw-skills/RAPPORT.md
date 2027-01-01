# RAPPORT — L'Huile sur le Feu, variante raw-skills

Site : accueil, carte, maison, infos et 404. Sortie `dist/huile-sur-le-feu/raw-skills/`. Build et `verifier-livraison.mjs` verts.

## QA (détail dans CONTROLE.md)
Corrigé en phase 3 : contraste du surtitre d'accueil, lisibilité du h1 sur la photo, vides des héros (R3), deux sections photo/texte à la suite (R2), débordement à 1280 sur maison (R22), étiquettes longues, chaîne mobile sans amorce, index de carte tronqué à 1440, mention « sur place » en double, échelle de tailles, `twitter:card`.

Restent : R8 partiel (6 jetons), R5 avec réserve sur deux recadrages, horaires répétés sur l'accueil (appel et pied), contraste du pied KYW sur la 404.

## Placeholders et éléments manquants
- Huile à la truffe blanche : prix absent, affiché « sur place ».
- Avis : aucune note affichée (absente de donnees.json) ; une citation Mapstr.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.

## À vérifier avec le client
- `03-salle.webp` (site officiel) : rendu très lisse, possible image générée (note de `photos/index.json`) ; son ardoise montre des prix sans lien avec la carte. Cadrée vers le bas sur bureau ; en mobile l'ardoise reste visible.
- Les plats en double (carpaccio, demi-lunes) sont repris tels quels avec leurs prix.
