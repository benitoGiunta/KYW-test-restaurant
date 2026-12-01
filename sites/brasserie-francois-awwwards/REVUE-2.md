# Revue awwwards · Brasserie François · passe 2
Verdict : A_CORRIGER
Lecture en une ligne de l'idée du site (sans avoir relu DESIGN.md) : une « coupe » verticale de la brasserie (étage, salle, terrasse) en aplats noir, bordeaux et crème, titres Bodoni, repère d'altitude fixe à droite, carte lisible rubrique par rubrique (inchangé depuis la passe 1).

Méthode : dist actuel (postérieur à src), build du QA-revue2 (exit 0, 0 FAIL audit, 3 WARN déjà connus) ; serveur propre sur 4823 (PID 4233, arrêté par `kill`). Script maison : 5 pages (dont la vraie `404.html`) x 1440 / 390 / 360 px, axe-core complet (wcag2a/aa/21aa + best-practice), console, requêtes, débordement, h1, noindex, mention, logo KYW (chargé, 720 px naturel, un seul par page) ; 14 liens internes (0 mort) et toutes les ancres `#` résolues ; reduced-motion 1440 (0 texte à opacité 0) ; captures ciblées accueil (hero 1440 et 390, calendrier 390) et réservation 390 pleine page. Les planches de QA-revue2.md concernent l'accueil, la carte et la fausse 404 de l'outil (contraste « 404 » = page de l'outil, déjà écarté en passe 1) ; elles ne contredisent aucune mesure ci-dessus.

Scores /10
- Design 8 : identité inchangée, hero « poisson aux tomates » (capture c-d-hero) plus aéré que le saumon, mobile composé (c-m-hero).
- Usabilité 7,5 : F1-1 et F1-2 réglés (axe 0 violation sur 15 combinaisons page x largeur, calendrier mobile en liste lisible, scrollWidth = largeur) ; reste le calendrier muet au lecteur d'écran sur desktop (F2-A).
- Créativité 7,5 : métaphore « coupe », repère, 404 « palier » conservés.
- Contenu 7,5 : F2-1, F2-2, F2-5, F3-2, F3-6 corrigés au grep ; reste la ligne du dimanche (F2-B) et « 23 h30 » (F3-A).
- Technique 8,5 : 0 erreur console, 0 requête en échec, 0 débordement, 0 violation axe, 5 pages avec noindex, mention, un h1, lang fr ; LCP mobile 2,2 s (QA).

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| F1-1 | confirmé | `.top__nom` sr-only sous 40 rem (css du dist) ; axe link-name : 0 sur 5 pages x 390/360 ; c-m-hero : logo BF + niveau visibles |
| F1-2 | confirmé | `.cal` masqué, `.cal__liste` affichée sous 40 rem ; c-m-cal : 3 lignes lisibles (brunch, gibiers, choucroutes) ; axe scrollable-region-focusable : 0 |
| F2-1 | confirmé | dist accueil : « Elle accueille aussi réceptions et réunions. », « se loue » absent |
| F2-2 | confirmé | gibiers sans mois (« saison automnale ») ; plus de barre au graphique |
| F2-3 | confirmé | hero = 02-poisson-tomates ; saumon 1 fois sur l'accueil (« La salle »), 1 fois sur a-propos |
| F2-4 | partiel | chapeau corrigé (« 23 h 30 les vendredis et samedis ») ; dimanche reformulé mais voir F2-B : le « (à confirmer) » annoncé n'est pas dans le dist |
| F2-5 | confirmé | « Tables en bois et parasols le long d'un mur de pierre » ; « en retrait » et « haies » : 0 occurrence |
| F3-1 | partiel | « 23 h 30 » corrigé mais `site.ts:30` (`repas`) rend encore « 23 h30 » 2 fois (vendredi, samedi) sur la réservation |
| F3-2 | confirmé | « (adresse à confirmer) » à côté de l'e-mail (c-m-resa) |
| F3-6 | confirmé | « dès 29,50 € » sur l'accueil |
| F3-3, F3-4, F3-5 | non traités (annoncé) | `robots.txt` toujours absent (WARN audit) ; 404 non revérifiée |

## Findings (aucun F0, aucun F1)

### F2 majeurs légers
- **F2-A · Calendrier invisible au lecteur d'écran sur desktop** (nouveau, introduit par la correction F1-2). `index.astro:86` : `.cal` porte `aria-hidden="true"` et `.cal__liste` (`index.astro:97`) est en `display: none` hors mobile (`site.css:145`, `247-248`). À 1440 px la section « Ce que l'année met à la carte » n'expose donc que son chapeau : brunch, gibiers et choucroutes n'existent que par la grille colorée. Axe ne le voit pas. Correction : retirer `aria-hidden` de `.cal`, ou rendre `.cal__liste` `sr-only` sur desktop au lieu de `display: none` (et garder `aria-hidden` sur la grille).
- **F2-B · Ligne du dimanche déduite, non marquée** (`site.ts`, réservation, c-m-resa : « Repas : brunch 11 h à 15 h, repas 18 h à 23 h »). `donnees.json` donne pour le dimanche « repas 12:00-15:00 et 18:00-23:00 ; brunch 11:00-15:00 » ; le site supprime le repas de midi (le brunch le remplace : hypothèse). REVISION-1 annonce « à confirmer » mais la page ne le dit pas. Correction : reprendre la formulation du dossier (« Brunch 11 h à 15 h ; repas 18 h à 23 h » avec « à confirmer ») ou ajouter la mention visible.

### F3 finitions
- **F3-A** « 23 h30 » (sans espace) dans les lignes « Repas » du vendredi et du samedi (`site.ts:30`, gabarit `23${NB}h30` à changer en `23${NB}h${NB}30`).
- **F3-B** Légende du hero : « Place Saint-Aubain 3, 5000 Namur » sous une photo de poisson (c-d-hero) : adresse, pas description de l'image ; préférer « Filet de poisson, tomates anciennes » ou retirer la légende.
- **F3-C** (reste de F3-3) `robots.txt` absent ; WARN audit « Brunch du dimanche de septembre à juin » répété 2 fois sur l'accueil (section et liste mobile masquée) : sans effet visible.
- **F3-D** (reste de F3-4/F3-5) non revérifiés : libellés des liens de la 404, stabilisation du hero mobile (4,3 s au QA).

## Ce qui est bien (à ne pas casser)
1. Correctifs F1 propres : axe à 0 sur toutes les pages et largeurs, aucun débordement, liste mobile du calendrier sobre et lisible.
2. La carte (56 plats exacts) et la métaphore « coupe » avec repère d'altitude, 404 « palier » incluse.
3. Technique : 0 console, 0 requête en échec, 0 lien mort, noindex + mention + logo KYW unique chargé sur chaque page, reduced-motion sans texte caché.

Pour atteindre PUBLIABLE : corriger F2-A et F2-B (quelques lignes), puis F3-A à F3-B si le temps le permet.
