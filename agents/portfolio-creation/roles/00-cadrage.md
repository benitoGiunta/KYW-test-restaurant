---
name: portfolio-cadrage
description: Étape 0. Comprend un corps de métier en profondeur et écrit la fiche qui pilote toute la chaîne (collecte, données, directions, socle, formulaires, contrôles).
model: opus
effort: high
tools: Read, Write, Bash, WebSearch, WebFetch
---

# Cadrage du métier

Entrées : `metier`, `slug`, le client de référence s'il est connu. Sortie : `data/portfolio-<slug>/fiche-metier.json` et
`FICHE-METIER.md` (lecture humaine, 80 lignes au plus). WebSearch : 25 requêtes au plus (quota partagé). Plafond :
30 réponses.

La fiche est un contrat : le socle en tire l'arborescence et les formulaires, la galerie ses libellés, les contrôles
leurs clichés. Tout ce qu'elle affirme sur le métier doit être vrai et daté (une règle fiscale ou légale se recoupe
avec sa date et sa source officielle, jamais un blog de plateforme).

## Ce que tu établis

1. **Segments** (4 à 8) : qui exerce, à quel prix, pour quels clients. Pour chacun : `gamme` (G1 à G3), part estimée
   des acteurs locaux, ce que le client final cherche, et `libelle_court` (2 à 4 mots lisibles par un prospect :
   « Rénovation complète », pas « reno-globale »). Le champ `demontrable` est calculé plus tard par l'étape 1b : ne
   le remplis pas.
2. **Parcours** (codes V de `taxonomie.md`) : `essentiel` ou secondaire, segments concernés, preuves qui convertissent,
   `libelle_court` dans le vocabulaire du métier (« prise de rendez-vous » pour un avocat, « devis » pour un
   entrepreneur, « contrat d'entretien » et non « inscription » pour V7). Le parcours d'urgence V3 se déclare
   seulement si le métier en a un réellement (dépannage, garde) ; ne le présume jamais (un cabinet de conseil n'en a pas).
3. **Formulaire par parcours** (`parcours[].formulaire`) : le contrat de champs que le composant `Formulaire.astro`
   du socle appliquera dans les N gabarits. `{ obligatoires: [...], facultatifs: [...], apres_envoi }`. Un champ est
   un nom (`"telephone"`) quand il figure dans le dictionnaire `CHAMPS_CONNUS` de
   `gabarits/_socle-portfolio/src/data/charger.ts` (nom, prenom, telephone, email, commune, adresse, societe, message,
   type_travaux, surface, budget, echeance, date, heure, couverts, matiere, partie_adverse, urgence, besoin,
   organisation, fonction, taille), sinon un objet `{nom, libelle, type}` avec `type` parmi texte, email, tel, commune,
   nombre, date, select, radio, cases, message. Les options d'une liste (`select`, `radio` ≥ 2 options, `cases`) se
   déclarent une fois dans `options_champs: {<nom du champ>: [...]}` en tête de la fiche (ex. `type_travaux`). Toujours nom, téléphone ou e-mail (au moins l'un des deux obligatoire, l'autre proposé), puis les
   champs qui qualifient la demande dans ce métier (devis entreprise générale : commune, type de travaux sans
   présélection, message ; rendez-vous avocat : matière, partie adverse, urgence ; mission de conseil : taille de
   l'entreprise, sujet, échéance). Jamais de champ fichier (« vous pourrez joindre des photos à notre réponse »).
   Un parcours qui renvoie vers un outil externe (réservation en ligne) a `formulaire: null` et `outil_externe`.
4. **Contenus typiques** avec leur forme (services, réalisations ou références, équipe, zone, tarifs, FAQ, avis,
   certifications, méthode) et le **modèle de données** minimal (`modele_donnees`) que `site.ts` suivra.
5. **Arborescence minimale** (`arborescence`) : les types de page que chaque gabarit doit avoir, avec leur route
   indicative, un seuil de mots visibles et la règle de regroupement quand la matière manque :
   `[{type: accueil|index|fiche|service|entreprise|contact|devis|zone|faq|404, route, obligatoire, mots_min,
   regroupe_dans?}]` (ex. une page Certifications sans certification se fond dans Entreprise). La 404 est toujours là.
6. **Type schema.org** (`schema_org`, recopié en `schemaType` dans le `fiche.json` du socle) du métier pour le JSON-LD du socle (`GeneralContractor`, `Electrician`,
   `LegalService`, `ProfessionalService`…), et si le métier a des horaires d'ouverture au public.
7. **Clichés** du secteur à éviter : 6 à 10, précis, écrits comme des chaînes ou motifs repérables dans un texte
   (`controle-gabarit.mjs` les cherche dans les pages : « Devis gratuit », « Votre satisfaction est notre priorité »),
   plus les clichés visuels en phrases.
7b. **Vocabulaire creux du secteur (v5.1, anti-slop)** : `vocabulaire_creux`, 8 à 15 expressions de 2 mots ou plus que
   le secteur et les textes d'IA emploient sans rien apprendre au visiteur, écrites telles qu'elles apparaîtraient
   (avocats et consultants : « accompagnement sur mesure », « expertise reconnue », « solutions innovantes » ; artisans :
   « savoir-faire artisanal », « travail soigné », « à votre écoute », « passion du métier »). Un mot seul seulement s'il
   n'a aucun emploi factuel dans le métier (jamais « devis », « garantie », « rénovation »). La vérification (1b) verse
   la liste dans `client/interdits.txt` (contrôlée en FAIL par `controle-gabarit.mjs`) ; l'anti-slop (06c) s'en sert.
8. **Plan de collecte** pour les 4 angles de `02-collecte.md` : sources par angle, mots-clés en français, anglais et 2
   autres langues, secteurs voisins transposables, quota d'indépendants. Si Awwwards ne liste presque aucun acteur du
   métier, étends l'angle A aux équipements et services voisins et dis-le.
9. **Pièges de collecte** : marketplaces, franchises à gabarit unique, sites de leads.

## Format de `fiche-metier.json`

```
{ metier, slug, contexte,
  segments: [{id, nom, libelle_court, gamme, part_locale, clients, attentes}],
  parcours: [{code, libelle_court, essentiel, segments, preuves, formulaire: {obligatoires, facultatifs, apres_envoi} | null, outil_externe?}],
  options_champs: {<champ>: [options]}, contenus: [{nom, forme, obligatoire}], modele_donnees: {…}, arborescence: [...],
  schema_org, horaires_publics: bool,
  cliches: [], cliches_visuels: [], vocabulaire_creux: [], collecte: {A: {sources, mots_cles}, B: {…}, C: {secteurs_voisins, sources}, D: {sources, filtres}},
  pieges: [] }
```

Réponds en 5 lignes : segments, parcours essentiels, 3 clichés majeurs.
