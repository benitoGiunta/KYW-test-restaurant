# Gabarit « Ton sur ton » (entreprise-generale-v3-d05)

**Pour qui** : entreprise générale qui construit, rénove et aménage, avec des photos de chantiers où la matière se voit
(pierre, brique, bois) et un ton calme. Segments démontrables : extensions et annexes, rénovation, aménagements
intérieurs et extérieurs, construction neuve. Parcours : services ou réalisations, puis devis (téléphone et e-mail en
repli).

**Pitch** : photo bord à bord, liste classique des services, puis les réalisations une à une, chacune sur un champ de la
teinte de sa matière. Crème, encre, pierre, brique, bois ; Newsreader et Public Sans ; rayon 0, aucune ombre. Mouvement
M1 : la teinte change à la demande (Précédent / Suivant, glisser au doigt), rien ne bouge au repos.

## Pages (20)

| Page | Sections |
| --- | --- |
| Accueil `/` | Photo 66 % et h1, services (Construire / Rénover / Aménager), six réalisations teintées, engagement, devis |
| Services `/services/` | Liste par catégories avec postes inclus, déroulé |
| Service `/services/[id]/` (6) | Résumé et photo, inclus et repère, déroulé, réalisations teintées avec nuancier, questions, appel |
| Réalisations `/realisations/` | Filtre par service sans JS, grille 4:5, filet de teinte sous chaque titre |
| Fiche `/realisations/[slug]/` (9) | En-tête teinté, projet, travaux, galerie ou séquence, voisines, appel |
| Contact `/contact/` | Formulaire, coordonnées, horaires, zone |
| 404 | Phrase, liens (devis en premier) |

## Composants

Socle : en-tête, formulaire, photo, horaires, fil d'Ariane, pied, `Services`, `RangeeRealisations`, `Sequence`,
`Deroule` (retire « gratuit » du texte de méthode, cliché du métier), `Faq`. Propre : `ChampTeinte` (signature, et
nuancier sur les pages service). Données du gabarit : `src/data/d05.ts` (teinte et travaux par réalisation, questions
par service).

## Données

Consommées : entreprise (nom, coordonnées, TVA, horaires), zone, services (nom, résumé, inclus), réalisations (titre,
texte, photos et sujets d'actifs.json), méthode, engagements, champs du devis, `exemples.json` (questions réécrites).

Champs `null` ou vides qui masquent un bloc : avis, partenaires, aides, chantiers en cours, recrutement, délai de
réponse, visite gratuite, rayon d'intervention, portraits, durée des étapes, commune, année, surface et budget des
réalisations.

## Valeurs absentes des données

« Étape i sur n » : numéro d'ordre du déroulé, calculé sur la méthode publiée.

## Limites

- `d05.ts` est rédigé pour ce client : teintes, travaux et questions à réécrire pour un autre.
- La signature demande au moins cinq réalisations avec une photo nette en 4:5 et une matière identifiable.
- Pas de page entreprise (absente du cahier).
- Fiches à matière courte (231 à 237 mots pour trois d'entre elles) ; certaines photos ne font que 200 à 500 px.
- Structures prêtes pour un segment non démontrable : toiture et isolation se composent en texte tant qu'aucune photo ne
  les prouve ; le registre et les fiches reçoivent de nouveaux chantiers sans code (ajouter leur teinte dans `d05.ts`).
