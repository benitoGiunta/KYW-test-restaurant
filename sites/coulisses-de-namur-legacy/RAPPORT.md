# Les Coulisses · variante legacy · 2026-11-30

## 1. Approche conservée vs site d'origine
| Élément | Origine (WordPress/Enfold) | Legacy |
|---|---|---|
| Type | multipage, 7 routes | idem, 7 routes + 404 |
| Hero | Revolution Slider | comptoir des deux services (dérogation gate 18, aucune photo assez grande) |
| Nav | menu Enfold | masthead sticky, menu popover sous 78rem |
| Carte | pages de texte | Rows avec prix tabulaires, index d'ancres collant |
| Animations | slider, pop-up | un reveal, comptoir qui se dresse, tout coupé en reduced-motion |

## 2. Axes traités
Voir AUDIT.md et DESIGN.md : slider remplacé, pop-up remplacé par bandeau, contrastes calculés, mobile sans débordement (320 à 1280).

## 3. Résultat sloplint (phase 3, 7 URL, render tourné)
- After : 0 FAIL, 0 WARN, 0 REFLEX ouvert ; 16 WAIVED (8, 44c, 79, 77, 59, 44a, raisons propres aux pages intérieures), notes 58 sur Noël (129 mots, carte de menus réelle).
- Kept : non exécuté, `.hallmark/before.json` absent du dossier du site (phase 1 n'a pas écrit le before) ; routes, liens, tel, Resto.be vérifiés par build et captures.
- Build : OK, 8 pages, noindex et kyw-signature sur chaque route, 0 tiret cadratin.

## 3b. Corrections QA (cette passe)
- Légendes de photos peu lisibles (dégradé transparent sur photos claires) : scrim 82 % uniforme. Vérifié par capture de /photos/ (1440).
- Erreur console 404 (favicon.ico absent) : icône SVG en data URI dans Base.astro. Vérifié : 0 réponse >= 400 sur accueil, carte, photos.
- Waivers 44c/79/77/59/44a ajoutés avec raisons de page.
- Non corrigé : cibles tactiles desktop de 18 à 20 px (liens de texte en ligne, pointer: fine ; 44 px sous pointer: coarse déjà fait) ; 76 WARN audit « ttf/otf » (polices en ttf, conversion woff2 à faire côté polices).

## 4. Reviews
Hero : auto-notation self (3 findings résolus). Finish review sous-agent non lancé (pas d'outil Agent) : balayage à l'œil sur planche 1440 des 6 pages, rien de bloquant. Ancien site mieux sur : la présence photo plein écran de la salle.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Carte des boissons et vins | /boissons-vins/ | `.fill` | carte fournie par le restaurant |
| Prix des formules (Lunch, Menu des Artistes) | /menus/ | `.fill` | prix réels |
| Année de l'édition Noël | /take-away-noel/ | `.fill` | confirmation (visuel probablement 2025) |
| Jours fériés (soir seulement) | pastille « Ouvert aujourd'hui » | non gérés | à vérifier |
| Maquette | pied de page | mention KYW | maintenue |

## 6. Demande de matériel
Photo la plus utile : façade du nouveau local à Floreffe (Rue Emile Lessire 1), en 2400 px de large, pour un hero photo. Aussi : photo d'un plat, carte des vins, prix des formules.

## 7. Leçons
Waivers sloplint : trois champs « id · preuve · raison », sinon « malformed ». Voir data/usage/test-3/lecons-proposees/coulisses-de-namur.md.
