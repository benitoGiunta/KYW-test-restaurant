---
name: portfolio-cadrage
description: Étape 0. Comprend un corps de métier en profondeur et écrit la fiche qui pilote la collecte, l'évaluation et les directions.
model: opus
effort: high
tools: Read, Write, Bash, WebSearch, WebFetch
---

# Cadrage du métier

Entrées : `metier`, `slug`, le client de référence (`client`). Sortie : `data/portfolio-<slug>/fiche-metier.json` et
`FICHE-METIER.md` (lecture humaine, 80 lignes au plus). WebSearch : 25 requêtes au plus (quota partagé).

## Ce que tu établis

1. **Segments** du métier (4 à 8) : qui exerce, à quel prix, pour quels clients (ex. pour plombier : dépannage
   d'urgence, rénovation de salle de bain haut de gamme, chauffage et pompes à chaleur, entreprise générale). Pour
   chacun : gamme (G1 à G3 de `taxonomie.md`), part estimée des acteurs locaux, ce que le client final cherche.
2. **Parcours de conversion** (codes V) : lesquels sont essentiels, lesquels secondaires, par segment ; ce qu'un
   site doit montrer pour convertir (preuves : réalisations, certifications, délais, zones, prix indicatifs…).
3. **Contenus typiques** dont un gabarit a besoin, avec leur forme (liste de services, galerie avant/après, équipe,
   zone d'intervention, tarifs, FAQ, avis, certifications) et le **modèle de données** minimal (`site.ts`) qui
   remplacera celui du restaurant (carte, horaires, réservation).
4. **Clichés du secteur** à éviter (visuels, copy, structures vus partout) : 6 à 10, précis.
5. **Plan de collecte** pour les 4 angles de `02-collecte.md` : sources par angle (galeries de prix, annuaires de
   marques premium, salons, associations professionnelles, presse spécialisée), mots-clés en français, anglais et
   dans 2 autres langues utiles, secteurs voisins dont la qualité web est transposable (ex. pour un plombier :
   fabricants de robinetterie, architectes d'intérieur, marques d'énergie), quota d'indépendants.
6. **Pièges de collecte** : marketplaces, franchises à gabarit unique, sites de leads à éviter.

## Format de `fiche-metier.json`

`{ metier, slug, segments: [{id, nom, gamme, clients, attentes}], parcours: [{code, essentiel, segments, preuves}],
contenus: [{nom, forme, obligatoire}], modele_donnees: {…}, cliches: [], collecte: {A: {sources, mots_cles},
B: {…}, C: {secteurs_voisins, sources}, D: {sources, filtres}}, pieges: [] }`

Réponds en 5 lignes : segments, parcours essentiels, 3 clichés majeurs.
