# ETAT · toque-chez-vous · legacy · construction-3 (2026-12-01)

## Fait (phases 1 et 2)
- Phase 1 : audit, deal/draw, Spore cellar, comps, contenu réel, 9 sections + pied, 404.
- Phase 2 : nav slab sticky (CTA en contour, lien de section en cours `aria-current`), feuille Popover sous 60rem, bandeau fêtes avec « × » réel (script seulement, sessionStorage), états de bouton (hover sous `(hover: hover)`, active, disabled), cibles 44 px en tactile, safe-area (`viewport-fit=cover`), grain Spore sur bandes et puits (0,05), hero recadré (`70% 86%`, texte 31rem) pour garder la sauce et l'assiette dans le premier écran, légendes des photos 10 et 12, logo nav en WebP 300 px, pied avec marge basse.
- Mouvement : aucun reveal ni chorégraphie (Spore : état seulement) ; fondu 220 ms du menu ; reduced motion couvert ; page identique sans script.
- Contrôles : sloplint rendu 0 FAIL, 0 REFLEX, 0 WARN (4 DISMISSED notés dans le stamp : 23, 49, 59 ; 1 NOTE 58) ; scrollWidth = largeur à 320/375/768/1440 ; popover ouvert/fermé testé à 375 ; noindex, mention et kyw-signature sur `/` et `404` ; build OK.
- Revue du hero : auto-notation `self` (pas d'outil Agent) : fix, 3 findings résolus (titre touchait la sauce, assiette coupée, deux pleins côte à côte dans la nav et le hero).

## Reste (phase 3)
- Captures complètes (agent captures), QA 375/768/1440/1920, contraste mesuré sur le grain, axe, clavier réel.
- Lire en entier anatomy, imagery, craft, gates § 1 à 4, flow (lus par plages).
- RAPPORT.md, entrée de `.hallmark/log.json` avec `fingerprint`, `preflight.json`.
- À vérifier : accent Spore contre le logo (rose d'origine introuvable) ; texte de remplacement de l'alt du logo nav (`alt=""` dans un lien à `aria-label`).

## Pièges
- sloplint : FAIL 34 sur `Base.astro` si `overflow-x: clip` n'y figure pas (ajouté en `<style is:global>`) ; waivers à trois champs seulement.
- Barre de dev Astro : ses boutons apparaissent comme cibles de 40 px en capture et en mesure ; absente du build.
- Serveur de dev arrêté en fin de phase (PID 8756).

## Phase 3 (QA) terminée
- Corrigé : lien 404 (clé `salle` dupliquée), titre trop long ; axe contraste 0 sur 404 et accueil ; build OK. Voir RAPPORT.md.
- Reste : rien de bloquant.

## Passe 2 (relecteur-site)
REVUE-2.md écrit : PUBLIABLE, 0 F0/F1/F2, 6 F3 (landmarks, CLS 0,056, polices, chiffres romains, adresse x2, 404/favicon non revérifiés). Serveur port 4617 arrêté.
