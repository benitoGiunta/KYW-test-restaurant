# Revue raw-skills · Chez Rouge · passe 3

Verdict : **PUBLIABLE** (F0 : 0, F1 : 0, F2 : 0, F3 : 8)

Lecture en une ligne de l'idée du site : la feuille de menu de Chez Rouge, crème et un peu de travers, posée sur sa table rouge, avec le logo et le dessin de façade.

## Scores /10

- Design : 7,5. Identité tenue sur les 5 pages, pied de page en 2 colonnes propre à 768 (`/maison/`, `/infos/`).
- Usabilité : 8. « Réserver » présent à toutes les largeurs, aucune cible sous 24 px sur les liens et boutons mesurés.
- Créativité : 7. La carte en feuille de menu reste la meilleure idée.
- Contenu : 8. Presse attribuée, vin présent ; texte inchangé depuis la passe 2 (faits non revérifiés un à un).
- Technique : 8,5. 65 cas (5 pages, 13 largeurs de 360 à 1440) : 0 erreur, 0 débordement, 0 violation axe à 390, 768 et 1440.

## Vérification des corrections de REVISION-2

| Id | État | Preuve |
|---|---|---|
| F1-1 pied illisible en tablette | **vérifié** | `site.css:208` ; 5 pages, `404.html` comprise, à 761, 768, 820, 880, 900, 917, 1000, 1001 et 1024 : 0 paire de textes superposés, aucun élément hors fenêtre, scrollWidth = fenêtre ; captures 768 de `/maison/` et `/infos/` lisibles |

Aucune régression vue. La seule paire signalée (accueil à 1440, « Saucisse » et sa description) est un faux positif : interligne serré, rien ne se recouvre sur `home/d-03-scroll.png`.

## Autres contrôles

- Mention, un seul logo KYW (texte à 17 px), `noindex`, un `h1`, `lang="fr-BE"`, titres et descriptions distincts : conformes sur les 5 pages.
- Pages et fichiers principaux présents dans `dist/`, ancre `#presse` présente, aucune réponse en erreur.
- Audit (QA-revue3) : 0 FAIL. Les « tirets » signalés sont les demi-cadratins des plages horaires (0 cadratin dans le texte) ; robots.txt et sitemap sans objet pour une maquette `noindex`.
- La « 404 » en échec de contraste de `QA-revue3.md` est la réponse de `serve.mjs` à une URL absente ; `404.html` ouverte directement : 0 violation.

## Findings (F3, finition, non bloquants)

Restes de la passe 2, hors périmètre de la révision :

- **F3-1.** Carte, « Et pour boire » : deux vues du même cocktail côte à côte.
- **F3-2.** « Carte courte » répété sur l'accueil, la carte et La maison.
- **F3-3.** Horaires coupés au milieu d'une plage à 390 (« 12 h– / 14 h 30 »), tableau d'Infos et pied.
- **F3-4.** « Une table pour goûter le moment ? » sonne faux.
- **F3-5.** La maison à 390 : la photo du bloc KAAS n'occupe qu'environ la moitié de la largeur, calée à gauche.
- **F3-6.** La maison : la carte Le Fooding sans titre paraît vide à côté des autres.
- **F3-7.** Liste 01 à 04, arrêt « Namur Pont de France » absent d'Infos, graphie « Noel / Noël » à confirmer.

Nouveau :

- **F3-8.** `404.html` : le lien canonique pointe vers `/chez-rouge/raw-skills/404/`, qui n'existe pas dans `dist/`. Retirer le canonique de la 404.

## Ce qui est bien

1. L'identité vient du lieu : rouge du store, logo, dessin de façade, feuille de menu.
2. L'en-tête mobile compact garde les trois pages et « Réserver » sans chevauchement.
3. Base saine : axe vierge, aucune erreur, CLS 0 et LCP mobile à 1344 ms au plus (QA-revue3).

## Limites

Liens externes, widget Zenchef et itinéraire non retestés à cette passe.
