# Révision raw-skills · Le Félicien · passe 2

Périmètre : F0, F1, F2 de REVUE-2.md (soit F1-A seul). Les F3 ne sont pas traités.

| id du finding | décision | ce qui a été changé (fichier) | preuve de vérification |
|---|---|---|---|
| F1-A | corrigé | Prix de plus de 10 caractères : classe `plat__prix--long`, sur sa propre ligne sous le nom, aligné à gauche (`src/pages/carte.astro`) ; `align-content: start` sur `.plats li` pour que le prix reste collé au nom quand la ligne voisine est plus haute ; « 2 pièces » et « en plat » insécables (`src/data.ts`). | Build OK. 68 prix, 4 longs. 390, 768, 1440 : aucun prix sur plus d'une ligne. 320 : les 3 prix de croquettes sur 2 lignes (attendu, largeur). Aucun prix hors de sa ligne, `scrollWidth` égal à la largeur aux 4 tailles. Captures ciblées 390 et 1440 relues. |
