# Révision 1 · Carré d'herbes raw-skills (réponse à REVUE-1.md)

| Id | Décision | Changement (fichier) | Preuve |
|---|---|---|---|
| F0-1 | corrigé | « Plat au choix : Biche ou Poisson (menus en 4 et 5 assiettes) » ; Poisson retiré des ajouts (`carte.astro`, `site.ts`) | grep `dist/` |
| F1-1 | corrigé | texte « Lunch 20€ » effacé du drapeau par retouche locale de la copie du site (`06-facade-maison.webp` ; l'original de `data/` est intact) | image relue |
| F1-2 | corrigé | section, ancre et données « Fêtes à emporter » retirées (commandes closes le 27/12) | 0 « à emporter », 0 `id="fetes"` dans `dist/` |
| F1-3 | corrigé | régimes, allergies, vegan et sans lactose, arrivage (carte et Infos) ; lunch non modifiable pour toute la table | grep `dist/` |
| F1-4 | corrigé | photo du hero en colonnes 8 à 12, halo retiré (`site.css`) | bord droit du texte / gauche de la photo : 547/605 (1024), 659/752 (1280), 729/844 (1440) |
| F2-1 | corrigé | « Dessert » au lieu de « Poire » (`site.ts`) | build |
| F2-2 | sans objet | section retirée (F1-2) | |
| F2-3 | corrigé | sous 48rem, liste d'un jour par ligne ; espaces insécables dans les heures | capture 390 px |
| F2-4 | corrigé | `openingHoursSpecification` (`Base.astro`) | présent dans `dist/` |
| F2-5 | corrigé | mobile : la rangée du logo défile, seuls pages + Réserver restent collés (49 px) ; sommaire collé dessous | à 360 et 390 px : en-tête visible 0-49, sommaire 49-98, titre « Fromages » à 112 |
| F2-6 | corrigé | numéros de « Rang » retirés, titre d'accueil « Quatre formules, de 38 à 85 € », 404 reformulée | 0 « Rang n » dans `dist/` |
| F2-7 | corrigé | parking (Infos), paiement en espèces (bon cadeau) | grep `dist/` |
| F2-8 | corrigé | phrase sur le chef, le fait maison et le potager, avec lien (`index.astro`) | build |

Vérification : build OK ; 4 pages à 360, 390, 768, 1024, 1280 et 1440 px : 0 débordement, 0 erreur console. F3 hors périmètre.
