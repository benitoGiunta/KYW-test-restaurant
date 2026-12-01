# Les Terrasses du Prince · variante legacy · 2026-11-30 (QA, phase 3)

## QA (captures de l'agent captures + captures ciblées)
| Constat QA-build | Cause | Correction | Vérification |
|---|---|---|---|
| CLS mobile 0,144 (accueil), 0,157 (carte) | bascule Yeseva One / Archivo vers polices de secours de métriques différentes : le bloc `.hero__in` perdait une ligne au swap | trois `@font-face` de secours à `size-adjust` mesuré (Yeseva = 1,287 x Times ; Archivo = 0,986 x Arial ; Archivo Narrow = 0,86 x Arial), ajoutés aux piles de `tokens.css` | observateur layout-shift mobile : accueil 0,0005, la-carte 0,0002 |
| Erreur console « 404 resource » (accueil, desktop) | requête `/favicon.ico` | `<link rel="icon" href="data:,">` dans Base.astro | à recapturer par l'agent captures (non rejoué en entier) |
| Axe 404 : contraste `.kyw-footer__note` 4,36:1 | la 404 capturée est la réponse brute de serve.mjs (leçon commune) ; composant KYW intouchable | aucune | `404.html` servi directement : 0 violation axe, CLS 0 |
| Cibles tactiles petites desktop (6, 4) | liens en ligne, 0 en mobile | non traité (desktop, pointeur fin) | |
| Polices TTF/OTF, 376 Ko | Google Fonts (sous-ensemble variable) | non traité : hors périmètre maquette | |

Build final : `scripts/q.sh build` passe (6 pages) ; grep des 6 pages : noindex et kyw-footer présents partout.

## Non fait dans cette passe
Sweep sloplint, finish review par sous-agent (pas d'outil Agent), log Hallmark et cases DESIGN.md restantes : non rejoués dans cette passe QA (budget). À faire par une passe dédiée si le site est retenu.

## Placeholders et faits manquants
Inchangés depuis ETAT.md : horaires hors samedi midi, offres Job, millésime des menus de fête (hypothèses de la phase 1, à confirmer par le client). Aucun placeholder ajouté ni retiré en phase 3.

## Demande de matériel
Non rejouée ; voir DESIGN.md / AUDIT.md.
