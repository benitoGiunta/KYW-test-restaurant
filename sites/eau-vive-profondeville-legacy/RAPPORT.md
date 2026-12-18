# L’Eau Vive · variante legacy · 2026-12-18

## 1. Approche conservée vs site d’origine
| | Origine | Legacy |
|---|---|---|
| Type | site immersif de maison d’hôtes, hero vidéo | immersif photographique, 5 routes + 404 |
| Hero | vidéo plein écran | vue aérienne du moulin plein écran, plaque sombre bas gauche, Réserver |
| Nav | menu d’hôtel | slab sticky 64 px, popover sous 60 rem |
| Carte | pages tarifs/menus | trois menus en prix, carte en lignes (Rows), Fromages et desserts fusionnés |
| Animations | vidéo | aucune (Spore : état seulement) |
Dérogation : /dormir, /tarifs, /tourisme, /video, La Table du Tribeca non repris (hébergement ou site distinct, lien sortant conservé).

## 2. Axes traités
Type, couleur (rouge de marque en accent), composition, imagery : faits, voir DESIGN.md (checklist en entier, sauf gate 32 non recomparée).

## 3. Résultat sloplint
- Before : Floor 124 FAIL, Reflex 51. After : **0 FAIL, 0 REFLEX**, 5 WAIVED (23, 59 ×3, 83), 3 WARN, 6 NOTE. Render tourné (25 captures, 5 URL).
- Corrigés en QA : FAIL 34 (overflow-x clip aussi en `<style is:global>` dans Base), REFLEX 77 (section Fromages mince, fusionnée avec Desserts, capture vérifiée), erreur console 404 de l’accueil (favicon absent, `<link rel="icon" href="data:,">`, 0 erreur ensuite).
- Waivers : 59 (bandes photo à bord à bord, couture voulue), 83 (page galerie), 23 (prix en accent).
- WARN : 77 « 4 sections » = page contact courte (dismissed) ; kept non comparé (site-actuel non rendu, dismissed). Kept : rien d’enregistré.
- Build : passe (6 pages), pied KYW et noindex présents sur toutes les routes, `pnpm index` ok.

## 4. Reviews
Hero review et finish review : auto-notation `self` (pas d’outil Agent). QA captures : 0 violation axe sur accueil/carte, CLS ≤ 0,015, 0 débordement horizontal, 0 cible tactile trop petite sur les pages du site.
Non corrigés, hors périmètre : contraste 4,36:1 de la note du pied KYW (paquet partagé, interdit de modifier) ; la « 404 » du shoot est celle du serveur statique (faux positif connu) ; WARN audit sans canonical/og (maquette noindex) et polices ttf servies par Google Fonts.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Téléphone du Comptoir | le-comptoir | slot `.fill` | numéro confirmé par le client |
| Formulaire de contact | contact | `data-endpoint=""`, rien n’est envoyé | endpoint réel |
| Black Angus | carte | à vérifier | confirmation du chef |
Réservation = téléphone et e-mail (hypothèse). Aucun avis ni note repris.

## 6. Demande de matériel
Photo manquante la plus utile : le chef ou la brigade en cuisine (slot cuisine, 1600x1067 mini). Aussi : vrai logo en SVG, numéro du Comptoir.

## 7. Leçons structurelles
Voir data/usage/test-4/lecons-proposees/eau-vive-profondeville.md.
