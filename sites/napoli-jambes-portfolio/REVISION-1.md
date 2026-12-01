# Révision 1 · Pizzeria Napoli (Jambes) · portfolio
Corrigés : 9 (F1-1 à F1-3, F2-4 à F2-9). Refusés : 0. Impossibles : 0 (F2-9 corrigé en réduction, pas de nouvelles photos). F3 non traités (hors périmètre ciblé). Aucune finding F0.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 horaires rognés | corrigé | `base.css` : `.horaires` en `minmax(0, 1fr)`, carte `container-type: inline-size`, heures `min(var(--t-xl), 8.4cqi)` nowrap | mesure Playwright : 0 texte hors carte, 5 pages x 8 largeurs (360 à 1920) |
| F1-2 bento carte | corrigé | `base.css` : `.bento` en `minmax(0, 1fr)`, prix `min(t-xl, 17cqi)` nowrap, h3 `min(t-l, 6.4cqi)` (le mot « méditerranéenne » dépassait aussi) | idem, 0 débordement |
| F1-3 h1 « COMMANDER » | corrigé | `commander.astro` + `base.css` : `.affiche__titre--cmd` `min(t-mega, 11vw)`, marge sous le chapeau, note sous les boutons | 1 seule rangée de lettres à toutes les largeurs ; capture 1440 vérifiée |
| F2-4 pastille statique | corrigé | `Header.astro` : « Midi en semaine, soir tous les jours » | grep dist |
| F2-5 axe | corrigé | `engine/reveal.ts` et `drivers.ts` : SplitText `aria: 'none'` ; `Footer.astro` : `<section aria-label>` au lieu d'un 2e `<footer>` | axe 5 pages à 1440 et 390 : 0 violation |
| F2-6 contraste | corrigé | `tokens.css` vert `#17703d` ; `.lead` gras 700 sur rouge ; pile éteinte opacité 0,74 (au lieu de 0,32) | axe 0 sur 5 pages a 1440 et 390 |
| F2-7 nom | corrigé | `site.nomPublic` « Pizzeria Napoli Jambes » dans `<title>`, JSON-LD, og, pied | grep dist |
| F2-8 téléphone | corrigé | mention « numéro à confirmer » (pied, accueil, /commander/ x2) | rendu |
| F2-9 galerie | corrigé (réduit) | accueil : 2 vignettes au lieu de 4 | build |

Hypothèse : DESIGN.md inchangé (couleur verte légèrement foncée, même identité). Pile éteinte moins atténuée : l'effet d'allumage reste visible par la transition d'opacité et le scrub.
