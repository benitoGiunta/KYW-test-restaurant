# Sushi World Namur · variante legacy · 17/12/2026

## 1. Approche
Site d'origine gardé : one-page + carte + page restaurant, rose de la marque, photos du client. Changé : thème Sticker (Bowlby, pastilles die-cut pour les prix des plateaux), nav slab encre, hero Ledge, carte de 286 articles en Switcher. Dérogations : voir DESIGN.md § Approche.

## 2. Axes traités
Voir AUDIT.md : tous les axes de phase 1 et 2 faits (nav mobile, jour courant, reveal bento, états, F15).

## 3. sloplint
Before 50 FAIL / 10 REFLEX. After : 0 FAIL, 0 REFLEX, 3 WARN (77 carte, kept x2 sans objet). Kept : rien de disparu signalé. Render : 15 captures. Build : passe, 4 pages, noindex + kyw-signature + mention sur chaque route.
QA captures : 0 erreur console, 0 débordement, axe 0 violation sur les pages réelles (le 404 du serveur statique : contraste de la note du pied KYW, paquet partagé, non modifié).

## 4. Reviews
Hero review et finish review en auto-notation (`self`). Ancien site mieux sur : carrousel des 7 restaurants (remplacé par liste).

## 5. Placeholders et faits à vérifier
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Dimanche | Horaires | « Fermé (à confirmer) » | horaires réels |
| Prix de la carte | /carte/ | prix d'enseigne | prix Namur |
| Rid Zenchef | liens Réserver | 379530 | à confirmer |
| Photos 03, 01 | accueil | licence à confirmer | licence |
Aucun slot `.fill`. Aucun avis repris.

## 6. Demande de matériel
Photo de la salle intérieure du restaurant de Namur (1600 x 1000, ambiance en service) : manque le plus ; façade actuelle 600 x 800 seulement.

## 7. Leçons
Voir data/usage/test-4/lecons-proposees/sushi-world-namur.md.
