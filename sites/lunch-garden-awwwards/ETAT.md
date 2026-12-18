# ETAT lunch-garden awwwards (phase 2 sur 3, construction-2 terminée)
## Fait (phase 1)
- Concept « La journée continue », système, contenu, 5 pages statiques, checklist 1 à 18 (DESIGN.md).
## Fait (phase 2)
- Reveals déclaratifs (SplitText lignes et lettres, clip sur les photos, parallaxe légère), intro du hero.
- Module pilote `src/motion/journee.ts` (heure de la journée : défilement depuis maintenant, pointeur, trotteuse de repos, bande allumée, repère « maintenant », ligne d'état ouverte ou fermée), `idle.ts`, transition rideau vert (setup.ts).
- Règle déplacée sous le nom dans le hero (Concept Card), chiffres 9 et 21 masqués sous les bornes.
- Menu mobile `<dialog>` plein écran accessible ; hovers par rôle, focus, `:active` ; cibles ≥ 24 px.
- Mouvement réduit : curseur à l'heure réelle, pas de Lenis, rien de masqué.
- `public/og.png`, `favicon-32.png`, `apple-touch-icon.png`. Build OK.
- Contrôles Playwright (1440, 390, réduit) : 0 erreur console, 0 requête échouée, scrollWidth = viewport, menu conforme.
## Reste (phase 3)
- Shoot complet (agent captures), report.json : points 35, 36, 39, 45, 47 ; audit, axe, Lighthouse, LCP ; RAPPORT.md ; points 42 à 63.
- À 1280×720 les boutons du hero passent sous la ligne de flottaison (la règle est au-dessus) ; « Appeler » reste dans l'en-tête. À juger en phase 3.
## Décisions et pièges
- Haut de page = heure présente (si ouvert) : la règle du hero affiche la même heure que la ligne d'état ; fermé, elle part de 8 h 30.
- Le travail de phase 2 a été trouvé non commité (agent précédent interrompu) ; repris tel quel puis complété et commité.
- Serveur de mesure (port 4417) arrêté par son PID. Aucune modification de agents/ ni gabarits/.
- Phase 1 : établissement de Jambes (hypothèse), aucun prix inventé, aucune note ni avis, photos de la marque créditées.
