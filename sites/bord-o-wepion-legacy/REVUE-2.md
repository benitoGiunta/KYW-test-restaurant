# Revue legacy · Bord’O (Wépion) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l’idée du site : une brasserie de quai chaleureuse, fiches crème à double filet sur de grandes photos de façade et de terrasse, carte en rangées lisibles, annonce saisonnière (Comptoir de l’Écailler) mise en avant ; inchangée depuis la passe 1.

Preuves : `dist/` (16:40) postérieur à `src/` (`find -newer` vide) et captures de `QA-revue2.md` (16:49) postérieures au `dist/`, donc réutilisées (planches accueil, carte, 404 lues avec Read). Mesures propres de cette passe sur serveur dédié (port 4793, arrêté par `kill`) : 5 pages réelles (dont `404.html` du site) × 1440, 390 et 320 px, axe-core complet de `node_modules` après défilement et 2,5 s de repos, console, requêtes, débordement, cibles ; texte extrait du `dist/` ; 62 prix confrontés à `donnees.json` ; planche PIL ecailler, reservation et 404.html à 1440 et 390 px (non couvertes par la QA).

## Vérification des corrections annoncées (REVISION-1)
| id | verdict | preuve |
|---|---|---|
| F1-1 carte mobile Glaces/Sorbet | confirmé | `.row` Glaces et Sorbet : h3 342 px à 390, 272 px à 320, prix en dessous (`prixSous` vrai), 20 px, `white-space: normal` ; à 1280 : h3 511 px, prix 214 px à côté ; `scrollWidth` = fenêtre aux 3 tailles ; planche carte `m-03-scroll.png` : « Glaces / Choix : … / 4 € la boule / 8 € les deux boules » lisible, plus d’empilement lettre par lettre |
| F2-1 JSON-LD horaires | confirmé | `openingHoursSpecification` : lundi à samedi 12:00-14:30 et 18:30-22:30, dimanche 12:00-22:30 (= `donnees.json`), `url`, `image` (fichier présent, 82 Ko), adresse et téléphone corrects, sur les 5 pages |
| F2-2 OG et canonical | confirmé | 7 balises `og:*` (type, locale fr_BE, site_name, title, description, url, image) et `canonical` sur les 5 pages ; titres de page uniques ; `twitter:card` absent (voir F3-4) |
| F2-3 typographie carte | confirmé | texte extrait des 5 pages : 0 « boeuf/oeuf », 0 apostrophe droite entre lettres, 0 guillemet droit, 0 tiret cadratin, 0 espace manquant avant `: ; ? !`, 0 tutoiement ; « Fameuse Pasta », « Regard d’A… » en « » |
| F2-4 cibles tactiles | confirmé | 0 cible < 24 px sur 5 pages × 3 largeurs (script) ; ancres de catégorie ≥ 24 × 44, tél. 62 × 44, e-mail 189 × 44 |

## Scores /10
- Design : 7. Inchangé et cohérent (brun, crème, rouge enseigne ; Yeseva One + Archivo) ; pas de slop ; sage. Preuve : planches accueil, carte, ecailler, reservation à 1440 et 390 px.
- Usabilité : 8. Carte mobile réparée, menu popover, réservation à trois chemins, jour courant surligné (jeudi sur reservation 1440) ; 0 cible sous 24 px.
- Créativité : 6. Composition de brasserie standard ; peu de geste propre à Bord’O.
- Contenu : 8. 62 plats et prix = `donnees.json` (0 écart, 0 absent), adresse, tél., e-mail, horaires conformes, aucune invention ; typographie française propre.
- Technique : 9. 0 violation axe (15 cas), 0 erreur console, 0 requête en échec, 0 débordement (scrollWidth et enfants), un `h1` par page, `lang="fr"`, noindex, mention KYW et logo sur 5 pages ; LCP mobile 0,97 à 1,17 s et CLS 0 (QA) ; mouvement réduit : 0 texte à l’opacité 0.

## Findings
### F0 / F1 / F2
Aucun.

### F3 finitions (non bloquantes)
- **F3-1 · Notes internes encore visibles** : « Texte du site d’origine, à vérifier » (accueil), « édition à confirmer » (carte), « seat-flex.lovable.app (à confirmer) » (reservation). Mentions honnêtes de maquette ; à déplacer vers ETAT.md à la livraison client.
- **F3-2 · Annonce sans année** : « du 5 décembre au 1er janvier » (accueil, ecailler) fausse à partir du 2 janvier ; à retirer à cette date.
- **F3-3 · `sitemap-index.xml` et `sitemap-0.xml` présents, pas de `robots.txt`**, alors que toutes les pages sont `noindex` : retirer l’intégration sitemap du build (`astro.config.mjs`).
- **F3-4 · `twitter:card` absent** (audit WARN sur 4 pages) : ajouter `summary_large_image` dans `Base.astro`.

## Écarts QA écartés
- Axe `color-contrast` serious sur la « 404 » du QA : réponse brute de `serve.mjs` (404 générique du dépôt, `.kyw-footer__note` 4,36:1) ; la vraie `404.html` du site mesure 0 violation à 1440, 390 et 320 px.
- WARN « phrase répétée » (horaires 6×) : même plage dans la liste des 6 jours, pas de répétition rédactionnelle.
- `ecailler/` et `reservation/` non capturées par la QA : relues ici (planche), mise en page correcte aux deux largeurs.

## Ce qui est bien (à ne pas casser)
1. Fidélité des données : 62 prix identiques au dossier, plateaux et huîtres conformes à l’affiche, aucune donnée inventée.
2. Accessibilité et navigation : 0 violation axe aux 3 largeurs, popover au clavier, lien d’évitement, jour courant surligné.
3. Sobriété technique : 1,1 Mo, LCP ≤ 1,2 s, CLS 0, un seul effet de révélation, contenu visible en mouvement réduit.
