# RAPPORT · L'Essentiel, variante raw-skills

Sortie : `dist/l-essentiel/raw-skills/` (accueil, carte, maison, infos, 404). Détail du contrôle : `CONTROLE.md`.

## QA
- Build et `verifier-livraison.mjs` : OK. Audit de l'agent captures (avant corrections) : 0 FAIL, 8 WARN (tirets des plages horaires, adresse répétée, sitemap/robots sous sous-chemin).
- Corrections de phase 3 : façade débordante, bande vide au-dessus de la photo de « La maison », enseigne masquée dans le héros, tableau d'horaires, plan en mobile, photo du bandeau infos agrandie, adresse en double, position des h1 intérieurs, espace insécable.
- Non refait après corrections : audit.mjs, axe et LCP (les vérifications ciblées portent sur la mise en page).

## Éléments manquants (dits en formule client)
- Composition du menu Plaisir : « Le menu en quatre temps. » La liste des plats sera ajoutée dès que vous nous la transmettez.
- Photos de la carte d'hiver : les photos de plats datent d'une autre saison et ne sont pas nommées.
- Terrasse : pas de photo.
- Note Google : non affichée.

## Réserves
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page ; `noindex`.
- Pied KYW : contraste 4,36:1 relevé sur la 404 (composant partagé).
- Image de partage composée en Liberation Serif, pas en Cormorant.
- L'état d'ouverture est figé à la date du build : reconstruire après le 5 janvier.
