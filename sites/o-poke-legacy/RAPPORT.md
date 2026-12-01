# O-Poké · variante legacy · 01/12/2026 (phase 3, QA)

## 1. Approche
Macrostructure conservée (one-page + /review, /contact, /colofon, 404). Thème vert profond, forme Marquee Hero avec hero en Index (la carte ouvre la page), genre playful. Dérogation : waive 44c (bandeau sous le fold dans le premier écran).

## 2. QA (passe captures lue, planche accueil)
- Console 0 erreur, 0 requête en échec, 0 débordement horizontal, LCP < 1 s, CLS <= 0,001, 60 FPS, axe : 0 violation sur accueil et avis.
- Audit : 0 FAIL, 36 WARN (polices ttf/otf du paquet KYW sur /colofon/, hors périmètre du site).
- Écart restant : 404, `.kyw-footer__note` 4,36:1 (seuil 4,5:1). Cause : composant partagé `packages/kyw-footer`, non modifié ici. À corriger dans le paquet.
- Liens en ligne « Wilfredor » (56x18) et « la page d'accueil » (128x20) en desktop : liens dans une phrase (exemptés WCAG 2.5.8) ; 44 px déjà appliqué sous `pointer: coarse`.
- Aucune page cassée sur les planches : aucune correction de code nécessaire.

## 3. Sloplint (accueil + /review)
0 FAIL, 0 REFLEX ouvert. WARN : F19 (4 graisses, le 400 vient du pied KYW), 77 (page /review courte), 2 WARN kept (pages d'origine non rendues). Waivers : 44c, 79. Avant : 149 FAIL, 27 REFLEX. Build : 5 pages, noindex et kyw-footer présents sur toutes.

## 4. Reviews
Hero review : self (phase 2). Finish review par sous-agent non lancée (pas d'outil Agent) : auto-notation, écart connu = bandeau dans le premier écran.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Bandeau générique | accueil | image Takeaway.com illustrative | photo du restaurant |
| Photo piments | accueil | Wilfredor, CC BY-SA 4.0 | photo client |
| Composition des bowls | accueil, `.fill` | à compléter | composition réelle |
| Avis d'origine | /review, `.fill` | repris à vérifier | texte validé |

À confirmer aussi : téléphone, note « 5 étoiles sur 276 avis ».

## 6. Matériel
Photo la plus utile : un bol de poké dressé, vue de dessus, 1600x1000, pour le hero. Ensuite façade et comptoir (Marché Saint-Rémy).

## 7. Leçons
Voir data/usage/test-3/lecons-proposees/o-poke.md.
