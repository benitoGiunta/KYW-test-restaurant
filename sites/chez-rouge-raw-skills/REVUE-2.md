# Revue raw-skills · Chez Rouge · passe 2

Verdict : **A_CORRIGER** (F0 : 0, F1 : 1, F2 : 0, F3 : 7)

Lecture en une ligne de l'idée du site : la feuille de menu de Chez Rouge, crème et un peu de travers, posée sur sa table rouge, avec le logo et le dessin de façade.

## Scores /10

- Design : 7. Identité tenue sur les 5 pages ; pied de page cassé en tablette.
- Usabilité : 6,5. « Réserver » présent à toutes les largeurs ; adresse, horaires et liens du pied illisibles entre 761 et 880 px.
- Créativité : 7. La carte en feuille de menu reste la meilleure idée.
- Contenu : 8. Presse propre et attribuée, vin présent, photos accordées à la carte.
- Technique : 8. 0 erreur console, 0 violation axe (5 pages à 1440, 1024, 768, 390, 360), 0 débordement, 29 ressources internes sans erreur ; chevauchement du pied invisible à ces contrôles.

## Vérification des corrections de REVISION-1

| Id | État | Preuve |
|---|---|---|
| F1-1 titres de presse | vérifié | La maison à 1440/390 : plus de parenthèses ; titre du Vif lu sur le scan (intertitre). Moustique : « confirmé en ligne » repris de la révision, non revérifié ; page du Vif en 403 à curl, à ouvrir à la main |
| F1-2 « Réserver » mobile | vérifié | 390 et 360 : bouton 86 × 44, en-tête 70 px, aucun chevauchement, scrollWidth = fenêtre |
| F1-3 vin | vérifié | « vins nature et biodynamiques » sur la carte ; conforme au dossier et au scan |
| F2-1 « tout / le reste » | vérifié | 0 occurrence dans les pages |
| F2-2 photos | vérifié | menu seul en ouverture de carte, saucisse-purée sur l'accueil, cocktail à la place du poisson (voir F3-1) |
| F2-3 description, redites | vérifié en partie | phrase de Moustique attribuée ; « carte courte » reste sur l'accueil, la carte et La maison (F3-2) |
| F2-4 nom du restaurant | fait, avec régression | surtitre et pied écrivent « Chez Rouge » ; le texte ajouté au pied casse la grille en tablette (F1-1) |
| F2-5 assiette 768 | vérifié | entière à 768, aucun élément hors fenêtre |
| F2-6 JSON-LD | vérifié | `hasMenu` et `openingHoursSpecification` présents |
| F2-7 Zenchef | vérifié | `rid=385106` lu sur chezrouge.be (`data-restaurant`), URL directe en HTTP 200 ; widget non essayé |
| F2-8 scan du Vif | vérifié | limité à 440 px, net à 768 |

## Findings

### F1

- **F1-1. Pied de page illisible en tablette, sur les 5 pages (régression de la révision).** `site.css:197` : `grid-template-columns: auto minmax(0,1.4fr) minmax(0,1fr) auto`. La baseline `Base.astro:91` (« Chez Rouge · Bistrot de quartier ») élargit la première colonne à 288 px ; à 768 px il reste 49 px pour les infos et 35 px pour la navigation (contenu 162 et 98 px). « Rue Saint-Jean 7 », les horaires et « Accueil, Carte, La maison, Infos, Instagram » s'impriment les uns sur les autres. Mesure : 5 à 6 paires de textes superposées de 761 à 878 px, 1 encore jusqu'à 917 px ; sans le nom ajouté, 1 à 761-768 et 0 à partir de 820. Correction : entre 761 et 1000 px, passer `.pied` en 2 colonnes (marque et infos, puis navigation et bouton), puis vérifier à 761, 768, 820, 900 et 1024 qu'aucun texte n'en recouvre un autre.

### F3 (finition, non bloquant)

- **F3-1.** Carte, « Et pour boire » (`carte.astro`) : à 768 et 1440, deux photos du même cocktail côte à côte, et l'une revient sur l'accueil.
- **F3-2.** « Carte courte » répété sur l'accueil, la carte et La maison.
- **F3-3.** Horaires coupés au milieu d'une plage à 390 (« 12 h– / 14 h 30 ») dans le tableau et le pied (déjà F3-2 en passe 1).
- **F3-4.** « Une table pour goûter le moment ? » sonne faux (déjà F3-4).
- **F3-5.** La maison à 390 : la photo du dressage (bloc KAAS) n'occupe qu'environ la moitié de la largeur, calée à gauche.
- **F3-6.** Carte Le Fooding sans titre : elle paraît vide à côté des autres.
- **F3-7.** Restes de la passe 1 : liste 01 à 04, arrêt « Namur Pont de France » absent d'Infos, graphie « Noel / Noël » à confirmer.

## Ce qui est bien

1. L'identité vient du lieu : rouge du store, logo, dessin de façade, feuille de menu.
2. L'en-tête mobile compact garde les trois pages et « Réserver » sans chevauchement.
3. Base saine : axe vierge, aucune erreur, reduced-motion statique, lien d'évitement en premier, CLS 0 et LCP mobile au plus 1352 ms (QA).

## Limites

Widget Zenchef et itinéraire non essayés. La 404 en échec de contraste dans `QA-revue2.md` est la page générique servie par `serve.mjs`, pas `404.html` du site (0 violation).
