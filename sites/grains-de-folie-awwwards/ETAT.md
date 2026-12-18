# ETAT : grains-de-folie-awwwards, construction-3 (phase 3 sur 3, QA faite)

## Fait (phase 1)
- Concept « Le minutage », système, 5 pages, polices, photos, favicon, OG : voir DESIGN.md.

## Fait (phase 2)
- Module pilote `src/motion/minutage.ts` : horloge d'en-tête scrubbée 16:00 à 00:00 (404 épinglée « --:-- »), aiguille de repos sur la feuille de route du hero (48 s par soirée, pointeur, case allumée), filets des rails horaires tirés au scroll, en-tête qui s'écarte en descendant (l'horloge reste).
- `idle.ts` (entrée de repos sur `gsap.ticker`), `apercu.ts` (index des formules : vignette qui suit le pointeur, bureau), `menu.ts` (carnet plein écran au téléphone, `<dialog>` accessible).
- CSS : rôles de hover (remplissage minuté, trait, ligne d'index), tout sous `(hover: hover)` + `:focus-visible` + `:active`, pied KYW avec survol, `--ease-soft`/`--ease-out`.
- Favicon PNG 32 et apple-touch-icon 180. Débordement mobile corrigé (zone du pied en insécables : `scrollWidth` 390 sur les 5 pages à 390).
- Build OK. Mesures Playwright (script de scratchpad) : aiguille 43 px en 1,5 s, aperçu visible au survol, horloge 16:00 puis 00:00 en bas de page, menu (ouverture, focus, piège, Échap, retour du focus, navigation), réduit sans texte caché, 0 erreur console.

## Reste (phase 3)
- QA complète (captures de l'agent « captures »), `report.json` : `idleMotion`, `hover.noHoverChange`, `reduced`, contraste, cibles ; points 35, 36, 39, 41, 45 et 9 de DESIGN.md.
- À 1280×720 la feuille (objet de repos) commence à 721 px : si `idleMotion` est faux à cette taille, remonter la feuille (ou réduire le padding du hero).
- Contraste de l'en-tête en `mix-blend-mode: difference` sur photos ; superposition de l'horloge sur les titres pendant le défilement (marque et liens s'écartent déjà).
- RAPPORT.md, jury, contradictions de données (voir Décisions de phase 1 ci-dessous).

## Décisions
- Phase 1 : traiteur sans restaurant ni carte (`/carte/` = formules, `/reservation/` = devis), aucun prix ni horaire inventé ; adresse Namur et téléphone de la fiche (Ciney et +32 490 11 25 52 du site actuel non retenus, à noter dans RAPPORT.md) ; portraits à confirmer ; pas de loader, pas de GL ; en-tête `mix-blend-mode: difference`.
- Phase 2 : la navigation reste visible au bureau ; sous 640 px elle passe dans le carnet (« Menu »). L'aiguille est un objet du concept (l'heure d'une soirée type, illustrative), pas une décoration ; elle s'arrête hors écran et en mouvement réduit. Aucun compteur animé sur 5 / 11 / 3 (chiffres trop petits pour un compteur, risque de capture à 0). Le `aria-label` de la marque a été retiré (nom visible = nom accessible).

## Phase 3
- Contraste `.aiguille__h` corrigé, rebuild OK, captures ciblées accueil et 404 vérifiées. RAPPORT.md écrit.
- Reste : critique jury indépendant, cibles < 24 px du pied, horloge (faux positif axe), placeholders.
