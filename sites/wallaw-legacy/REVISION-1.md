# Révision 1 · wallaw legacy (24/12/2026)

7 findings traités (F0, F1, F2) : 7 corrigés, 0 refusé, 0 impossible. Les F3 ne sont pas dans la liste à traiter.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrige | « Droit pénal » (KS, CB, AE) et « Procédure pénale, droit pénal des affaires » (KS), `src/data/site.ts` | capture accueil 1440, fiches `equipe.txt` 39, 75, 84 |
| F0-2 | corrige | « Droit de la famille » (4, détail « divorce, filiation ») et « Droit des personnes » (KS, CL, AE), `site.ts` | capture accueil 1440, `equipe.txt` 41, 54, 72, 83, 86 |
| F0-3 | corrige | « Successions » (KS, CL), « Indivisions » (KS), « Faillites et entreprises en difficulté » sans détail (KS, CL), « Réorganisation judiciaire et liquidations » (KS), `site.ts` | capture accueil 1440, `equipe.txt` 38, 42, 56, 57 |
| F1-1 | corrige | pages intérieures sous 60 rem : les deux `tel:` sous le logo ; menu : les deux `tel:` avec les noms, `Entete.astro`, `page.css` | liens de 44 px à y=107 à 320, 360, 390 ; menu 52 px ; 0 débordement |
| F2-1 | corrige | « garantissent l'efficacité », « est garantie par l'Ordre… et les règles », `charte.astro` ; commentaire de `page.css` | `charte.txt` 19 et 27 ; les deux ALERTES §9 « garanti » du contrôle métier sont cette citation de la charte, pas une promesse de résultat |
| F2-2 | corrige | le complément est dans le même paragraphe que la méthode de base (ligne « Méthode de calcul » : taux horaire ou forfait, puis « En complément d'un honoraire de base : un pourcentage… ») ; `a_verifier` conservé dans `donnees.json` | capture honoraires 1440 |
| F2-3 | corrige | plus deux bandes collées : la section « Les méthodes de calcul », devenue trop mince (REFLEX 77), est fondue dans « Honoraires et paiement » ; l'aide juridique reste seule en bande, `honoraires.astro` | capture honoraires 1440 |
| F2-4 | corrige | colonne des noms de 18 à 24 rem, `page.css` | les quatre noms sur une ligne à 961, 1024 et 1440 (et 390) ; deux lignes à 320 et 360, attendu au téléphone |

Contrôle métier : liens avocats.be en 200, aucune police tierce, seules les lignes §9 ci-dessus et le diplôme « études spécialisées ».
Image OG inchangée : le premier écran de l'accueil au bureau n'a pas changé.

Sloplint après correction (accueil, équipe, honoraires) : 0 FAIL, 0 REFLEX, 0 WARN. Charte (section non retouchée en largeur) : 1 REFLEX 77 et 1 WARN 77, page courte du site d’origine (gate 77 déjà écarté sur cette page dans RAPPORT.md).
Honoraires à 320 px : 0 débordement ; menu : noms et numéros séparés.
