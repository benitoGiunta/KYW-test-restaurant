# Revue raw-skills · Le Myconos · passe 3

Verdict : A_CORRIGER (F0 : 0, F1 : 1, F2 : 1, F3 : 5)

Idée du site en une ligne : la table de terrasse, nappe blanche posée de travers sur nappe bleue, cadre les photos, les fiches et les menus ; Cinzel et marine pour la Grèce, ambre pour réserver.

Scores /10 :
- design 7 : nappes nettes sur crème, mise en page 390 px recomposée (planches QA, captures ciblées des 6 pages).
- usabilité 7,5 : l'index de la carte s'arrête désormais au bon endroit ; deux filtres sur quatre restent hors écran à 390 px.
- créativité 7 : frise de tables, serviette, table manquante de la 404, propres à ce lieu.
- contenu 7 : un titre d'horaires faux sur la page « Venir ».
- technique 9 : 6 pages à 320/390/820/1440 : 0 débordement, 0 image cassée, 0 erreur console, 6 liens internes en 200 ; axe 0 violation (390 et 1440, 404 du site comprise) ; CLS 0, LCP mobile 0,97 s (QA-revue3).

Méthode : QA-revue3.md et ses 3 planches, puis scripts Playwright ciblés (les 6 pages, index et filtres, paysage, dates simulées, reduced-motion).

## Corrections de REVISION-2.md

| id | état | preuve |
|---|---|---|
| F1-1 titre masqué par la pile collante | tenu | 154 clics d'index (320/390/600/820/900/901/1440, 4 filtres) : 0 titre sous la pile, volet ouvert ; chargement de `#vins-grecs`, `#rotis`, `#grillades` à 320/390/820 : titre à y = 228, pile à 193 |
| F2-1 calamars « De la terre » | tenu | « De la mer » : seul « Calamars enfant » dans Enfants ; « De la terre » : les 9 autres |

Aucune régression vue : fermeture de fin d'année (24/12 : liste, 01/01 : un jour, 02/01 : masquée), lien d'évitement (1er Tab, caché sinon), reduced-motion (rien de masqué).

## Findings

### F1 majeur

**F1-1 · Le titre des horaires annonce le jeudi midi ouvert.** `src/pages/infos.astro:24`.
Preuve : h2 « Midi et soir, sauf le mercredi » ; `donnees.json` : jeudi « 18:00-22:00 » ; le tableau juste dessous dit « Fermé » le jeudi midi et le pied « sauf le mercredi (fermé) et le jeudi midi ». Qui ne lit que le titre peut venir un jeudi midi. Manqué aux passes 1 et 2.
Correction : « Midi et soir, sauf le mercredi et le jeudi midi » (ou `horairesLigne` sans « (fermé) »).

### F2 mineur

**F2-1 · Sur mobile, « De la terre » et « Sans viande » sont hors écran à l'arrivée.** `src/styles/global.css` (`.filtre { flex-wrap: nowrap; overflow-x: auto }` sous 900 px).
Preuve : à 320, 360 et 390 px, ces deux libellés dépassent la largeur ; planche carte `m-02-scroll.png` : seul « De la » coupé est visible. Le seul filtre lié au régime n'est pas vu sans défilement horizontal. Noté F3 aux passes 1 et 2, relevé d'un cran.
Correction : filtres à la ligne (grille 2 × 2), en recalculant `scroll-margin-top` (8rem et 12.5rem) sur la nouvelle hauteur.

### F3 finition

- **F3-1** · En paysage (844 × 390), en-tête et filtres collants couvrent 208 px sur 390 (246 px avec « Sans viande ») ; à 320 × 568 avec ce filtre, 276 px sur 568. Décoller la barre de filtres sur les écrans bas (`max-height: 500px`).
- **F3-2** · `src/data.js` : « 7 boissons » compte « Assiette apéro ». Écrire « 7 choix ».
- **F3-3** · `src/pages/maison.astro:19` : « une carte qui a peu changé » sans date, « on revient pour retrouver les mêmes plats » sans source ; `:50` : « à la main » n'est pas au dossier (il dit « maison »). Dater, couper, titrer « Fait maison ».
- **F3-4** · `src/pages/infos.astro:16` : « devant le store marine » décrit une photo, pas un repère.
- **F3-5** · Pied : « le mercredi (fermé) », redondant.

## Ce qui est bien (à ne pas casser)

1. Arrêt de l'index sous la pile collante, juste à toutes les largeurs et avec les 4 filtres.
2. Filtres plat par plat, « Sans viande » avec sa note ; horaires en tableau midi/soir lisible à 390 px.
3. Socle propre sur les 6 pages : mention, noindex, logo, un seul h1, JSON-LD, fermeture qui expire seule.

Écartés après vérification : contraste de la « 404 » de QA-revue3 (404 racine de `serve.mjs`) ; WARN sitemap/robots et phrase répétée (index + titre de famille) ; éléments hors fenêtre à 820/1440 (rangée décorative `aria-hidden`) ; lien d'évitement au milieu des captures pleine page (artefact).

Hypothèses : date de référence 02/01/2027 ; La Paysanne hors « Sans viande » et « De la terre », et Le Mézès (avec dolmas à l'agneau) sous « De la mer » comme la carte du restaurant : à confirmer avec le client.
