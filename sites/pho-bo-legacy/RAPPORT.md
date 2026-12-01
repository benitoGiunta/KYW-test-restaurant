# Phở Bo · variante legacy · 2026-12-01

## 1. Approche conservée vs site d'origine
| Élément | Origine (phobo.be, Order & Eat) | Legacy |
|---|---|---|
| Type | boutique de commande en ligne, une page + catalogue | multi-pages gardé : `/`, `/carte/`, 404 |
| Hero | bandeau de commande | split : titre, phrase, deux actions, bol de phở détouré sur trame vermillon |
| Nav | recherche et panier | barre de mât sticky, menu popover natif sous 60 rem, Commander en contour |
| Carte | catalogue de 40 articles, numéros de commande | 8 rayons, numéros conservés, prix tabulaires, photos détourées du client |
| Animations | flocons de neige, bandeau « fermés maintenant » | calme : trame qui se pose, un seul reveal ; flocons et bandeau supprimés (dropped) |
| Commande | `phobo.be/shop/` | lien conservé, `rel="noopener"` ; pas de formulaire de réservation |

Dérogations : gate 44c levée sur `/carte/` (page de liste, pas de hero visuel). Waives 8 et 83 depuis la phase 1.

## 2. Axes traités (AUDIT.md)
Contraste, hiérarchie de la carte, nav mobile, états (hover, active, focus), horaires avec jour courant et statut ouvert/fermé (Europe/Brussels), mouvement réduit : faits, preuves dans DESIGN.md. Non traités : pages CGV et confidentialité d'Order & Eat (dropped, liens conservés en pied).

## 3. Résultat sloplint
- Before : 183 FAIL, 106 REFLEX. After : 0 FAIL, 0 REFLEX, 1 WAIVED (44c carte), render tourné (10 captures).
- Kept : `kept: nothing recorded; before 183 FAIL, 106 REFLEX, now 0 FAIL, 0 REFLEX`. Dropped et reworded consignés dans `page.css` (« Commandez maintenat » en « Commander à emporter », gate 54).
- WARN restants, levés : 28a (images du pied et du premier rayon en `loading=lazy`, hors premier écran, faux positifs) ; 3 WARN `kept` (reason de la ligne reworded sous 12 caractères, `site-actuel/index.html` non rendu : sauvegarde du site d'origine, hors périmètre). NOTE 58 : 87 mots (accueil, panneau phở) et 139 (carte, liste de 40 articles : donnée).
- Render : URLs servies depuis `dist/` (port 4455). Build : `pnpm build:site sites/pho-bo-legacy` OK, noindex et pied KYW vérifiés sur `/`, `/carte/`, `404`.

## 4. QA de cette passe (QA-build.md absent : captures ciblées faites ici)
Corrigé et vérifié par mesure navigateur à 375 et 390 :
1. Index des rayons mobile : le titre « Boissons » touchait le prix (taille display trop grande sur 64 px de vignette). Titre en `--text-lg`, prix en `--text-md`, `overflow-wrap: anywhere` : aucun chevauchement (bord droit du nom < bord gauche du prix pour les 8 lignes), pas de débordement horizontal.
2. Carte, bande « Prêt à commander ? » : section mince (34 % de large, gate 77) : ajout de la photo d'emporter en colonne (capture 1440 vérifiée) ; REFLEX 77 levé.
3. Carte, écarts entre rayons de 107 px (gate 59) : `padding-block` des rayons à `--space-3xl`, marge de la bande à `--section-gap-s` ; REFLEX 59 levé.
4. Gate 44c carte : waive écrit avec raison propre à la page.
Vérifié sans correction : menu mobile ouvert (3 liens, bouton Menu referme, voile couvre la barre, bouton non inversé : acceptable) ; section horaires visible après défilement (l'absence sur la capture automatique du bas de page était un timing du reveal) ; images lazy chargées (fichiers valides, tailles correctes) ; `lang`, `<title>`, un `h1` par page.
Ce que l'ancien site faisait mieux : panier et commande intégrés (ici : renvoi vers `phobo.be/shop/`).
Jury non lancé (facultatif).

## 5. Placeholders et faits manquants
Aucun placeholder, aucun slot `.fill`. Textes à vérifier : horaires habituels (jours fériés inconnus, statut « ouvert maintenant » calculé), descriptions de la carte reprises telles quelles du site d'origine (ex. « -hoisin sauce- » avec tirets d'origine), mention « pas de livraison pour le moment ».

## 6. Demande de matériel
Slots : hero (bol de phở, 900x900 détouré, fond transparent), bande Commander (emporter, 600x600 min 1200x1200 conseillé), 8 rayons (900x900 détourés ; Boissons sans photo). Photo qui améliorerait le plus la page : une photo réelle du comptoir ou de la façade rue du Président 9 (le site n'a aucune image du lieu), en 1600x1000 paysage.

## 7. Leçons structurelles
Voir `data/usage/test-3/lecons-proposees/pho-bo.md` (mode figé, agents/ non modifié).
