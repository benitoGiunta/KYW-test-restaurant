# Raw skills · phase 3 sur 3 : contrôle D5 et QA

Lis `commun.md`, la section C de `regles.md`, puis `ETAT.md` et `QA-build.md` du site. Les captures et l'audit sont déjà faits : lis les planches indiquées.

1. **QA de `section-layout-systems`** : la liste des motifs rendus doit correspondre au plan.
2. **QA de `design-imagery-photography`** : ratios, point focal à 390 et à 1440, voile sous le texte, aucune image agrandie.
3. **Contrôle R1 à R22** (section C de `regles.md`), avec des mesures par script Playwright hors dépôt :
   - boîtes et vides du premier écran ;
   - rapport naturalWidth / largeur affichée ;
   - tailles et contrastes ;
   - fonds de section ;
   - survols de tous les liens ;
   - transition, image par image ;
   - hauteur de la carte en mobile ;
   - prix retrouvés ;
   - nombre d'apparitions du numéro en grand ;
   - premier écran mobile ;
   - `verifier-livraison.mjs`.

   Remplis le tableau `R n° → tenu / échec + preuve` dans `CONTROLE.md`.
4. **Relecture visuelle R20** : captures pleine page à 1440 et à 390 de chaque page, relues composant par composant (tableaux, grilles, colonnes, boutons, ornements au repos, accents des titres).
5. Corrige ce qui échoue, deux tours au plus, chaque correction vérifiée par une capture ciblée. Rebuild via `scripts/q.sh`.
6. Écris `RAPPORT.md` (QA, éléments manquants dits en formule client) et mets `ETAT.md` à jour. Le build final doit passer.
