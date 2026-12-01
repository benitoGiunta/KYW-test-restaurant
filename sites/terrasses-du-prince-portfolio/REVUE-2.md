# Revue portfolio · Les Terrasses du Prince · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une « ardoise » de brasserie nuit bleue et crème où la carte complète est l'accueil, avec grands chiffres de formules, mots géants SALLE CAVE CUISINE et barre fixe Réserver / Appeler / Fêtes (inchangée depuis la passe 1).

Scores /10 : design 8 (galerie Salle en grille 4×2 sans trou, hero Salle recadré sur la salle, `rel2-sheet-1440.png`) ; usabilité 8 (5 liens d'en-tête visibles à 390 et 360 px, formulaire factice retiré, deux boutons clairs) ; créativité 7 (inchangée) ; contenu 8 (notes de suivi retirées : 0 occurrence de « à confirmer / illustratif / millésime » sur 21 mesures) ; technique 9 (0 violation axe sur 7 pages × 1440/390/360, 0 erreur console, 0 requête en échec, 0 débordement, 0 lien mort sur 193).

Méthode : dist (01:21:31) postérieur à `src/` (dernier changement 01:20:05) et antérieur aux captures du QA-revue2 (01:30) : captures réutilisées (planches home et carte lues). Script maison : 7 pages dont `404.html` × 1440, 390, 360 px (axe-core complet, console, réponses ≥ 400, scrollWidth, h1, noindex, mention, notes de suivi, `<img>` vides, en-tête visible) ; liens internes résolus sur fichiers de `dist/` ; captures pleine page de Salle, Formules, Histoire, Réservation à 1440 et 390 px. Serveur 4872 (PID 10228) arrêté.

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 | confirmé | `site.ts:81` égalité stricte « Rigatoni all'arrabbiata » ; DOM /carte/ : 0 `<img>` sur « Rigatoni jambon-fromage » et sur « Cocktail Maison » ; vignette bien présente sur l'arrabbiata (planche carte m) |
| F1-2 | confirmé | axe : 0 violation `color-contrast` sur 21 mesures ; `.formule__desc` lisible sur crème (formules d et m) |
| F2-1 | confirmé | 0 note de suivi dans le texte rendu ; Histoire affiche « presse, 2022 » sans badge |
| F2-2 | confirmé | /carte/ 390 : « 1 pièce 11 € » / « 2 pièces 17 € » sur deux lignes, titres de plats sur 2 lignes (planche carte m) |
| F2-3 | confirmé | 390 et 360 : La carte, Formules, La salle, La maison, Réserver visibles, scrollWidth = largeur |
| F2-4 | confirmé | grille 4×2 pleine (salle d), hero 21/9 montre salle et cuisine |
| F2-5 | confirmé | Réservation : deux boutons (Tablebooker, appel), plus de formulaire |
| F2-6 | confirmé | axe : 0 violation `region`, `landmark-no-duplicate-contentinfo`, `heading-order` |
| F2-7 | confirmé | `aria-prohibited-attr` : 0 violation ; restent 2 « incomplets » `color-contrast` (`p[data-etat-texte]`, barre d'état « partiellement masquée par un autre élément », faux positif lié à l'en-tête sticky) et 1 `aria-prohibited-attr` incomplet sur `section[aria-labelledby=cat-plats-de-brasserie-soir] > ul` (à contrôler, non bloquant) |
Aucune régression observée. Build OK (QA-revue2 : exit 0, 7 pages).

## Findings (aucun F0, F1 ni F2 ; les F3 de la passe 1 non traités subsistent)
### F3 (finition)
- **F3-1 · Typographie.** 17 apostrophes droites (`'`) sur /carte/ et 0 courbe ; 6 sur la 404, 3 sur Formules et Histoire. Espaces ordinaires avant « : » : 2 sur /carte/, 3 sur Formules et Histoire. Corriger par ’ et U+00A0.
- **F3-2 · « 10 € / pers. »** toujours coupé sur deux lignes à 1440 px (formules d, « 10 € / » puis « pers. »). Insécable ou `white-space: nowrap` sur la formule.
- **F3-3 · Doublon** sur /reservation/ : « En ligne via Tablebooker, ou par téléphone. Réservation en ligne ou par téléphone. » (reservation m et d). Garder une phrase.
- **F3-4 · 404** : `canonical` vers `/terrasses-du-prince/portfolio/404/` ; lien « la page d'accueil » 128 × 20 px (QA-revue2) ; contraste du pied KYW de la 404 (composant du paquet, à signaler à la session mère).
- **F3-5 · `<img>` vide** : 1 sur l'accueil et sur /carte/ (boîte d'aperçu au survol), à créer au survol ou à pourvoir d'un `src` transparent.

## Ce qui est bien (ne pas casser)
1. La carte complète, fidèle à `donnees.json`, avec onglets Lunch / Carte, et la nav mobile à deux rangées qui garde toutes les destinations.
2. La page Formules en grands chiffres et la galerie Salle en grille régulière.
3. Statut d'ouverture calculé, barre basse Réserver / Appeler / Fêtes, mention Maquette, logo KYW et noindex sur les 7 pages.

Remarque de dépôt : les 8 fichiers de `src/` de la révision 1 et le `dist/` reconstruit sont modifiés mais non commités au moment de la revue.
