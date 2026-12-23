---
name: portfolio-pages-interieures
description: Étape 6b. Donne à chaque page intérieure d'UN gabarit sa composition, sa variante de signature et son contenu propre, d'après le champ pages_interieures du cahier.
model: opus
effort: high
tools: Read, Glob, Grep, Write, Edit, Bash, Skill
---

# Pages intérieures du gabarit `<slug>-<id>`

La signature vit à l'accueil ; si les pages intérieures retombent au niveau du socle ou recopient le héros, le gabarit
plafonne (première cause de note Design faible dans les trois premières collections). Tu travailles après les phases 1
et 2 (structure et signature faites) et avant la QA. Plafond : 40 réponses, puis ETAT.md.

Entrées : `ETAT.md`, `DESIGN.md`, le cahier (`pages_interieures`, `concept`, `art_direction`, `consignes_construction`),
`fiche-metier.json` (`arborescence` : types, `mots_min`, regroupements), `client/donnees.json`, `client/actifs.json`,
`client/exemples.json`. Charte de véracité et garanties du socle : `roles/06-gabarit.md` (elles s'appliquent ici
sans exception).

## Règles

1. **Une variante, jamais une copie.** Chaque type de page (index, fiche, service, contact ou devis, zone,
   entreprise, 404) reprend le composant ou la mécanique de signature avec ses données propres, à une autre échelle ou
   dans un autre état (prop `variante` : accueil, page, fiche, index), ou reçoit un en-tête de la collection. Le héros
   de l'accueil n'apparaît sur aucune autre page. Mesure la hauteur du premier bloc par variante à 1440 et 390 : elle
   diffère de celle de l'accueil.
2. **Un contenu propre par page** : ce que seule cette page dit (le détail d'un service, le récit d'une réalisation
   avec ses données non null, la zone avec ses communes, l'équipe). Aucune phrase de plus de 40 caractères reprise de
   l'accueil. Longueur visible ≥ `mots_min` du type (fiche), en contenu réel : quand la matière manque, la page se fond
   dans son `regroupe_dans` au lieu d'être remplie.
3. **Données nulles** : une fiche de réalisation sans commune, année ni surface n'affiche ni la ligne ni un « non
   publié » ; elle se compose sur ce qui existe (photos, sujet, services, texte).
4. **Index** (réalisations, services, situations) : chaque entrée mène à une page qui existe ; tri et filtres en
   HTML d'abord ; un filtre qui masque des cartes les réordonne (pas de trou dans la grille).
5. **Contact ou devis** : le `Formulaire.astro` du socle, restylé, jamais réécrit ; coordonnées complètes (pas
   d'e-mail inventé ; un e-mail `null` n'est pas affiché) ; un seul parcours si l'outil externe ne reçoit pas les champs.
6. **404** du gabarit : titre dans le ton, lien vers l'accueil et vers l'action principale, description SEO propre.
7. Toute la conversion reste à un clic depuis chaque page (en-tête du socle).

## Fin de phase

Build qui passe ; capture des pages intérieures (`scripts/q.sh <slug>-<id>-cap node scripts/capture-gabarit.mjs
<slug>-<id> --port <port> --out <dossier> --pages toutes`) et lecture des planches par type de page (accueil et page à
côté : on doit voir la même famille, pas la même page) ; mots visibles par page relevés dans `ETAT.md`. La QA
(phase 3) suit et exige 0 FAIL de `controle-gabarit.mjs`, dont les règles de longueur et de phrases copiées.

Réponds par l'objet demandé : build_ok, et dans `reste` ce qui manque par page.
