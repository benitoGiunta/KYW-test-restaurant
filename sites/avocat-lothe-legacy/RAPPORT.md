# Pierre Lothe, avocat · variante legacy · 2026-12-23

## 1. Approche conservée vs site d'origine
| | Origine | Legacy |
|---|---|---|
| Structure | multi-pages | multi-pages (14 pages) |
| Type | web générique | Bricolage Grotesque + Source Serif 4 (thème Editorial, deal 3/3) |
| Héros | images clichées | titre et action à gauche, index des matières à droite |
| Nav | menu classique | bannière, menu Popover sous 68rem sans script |
| Couleur | bleu du logo | conservé, fond teinté |
| Animation | aucune marquante | filets de l'index tracés une fois, coupés en mouvement réduit |
| Carte | Google Map intégrée | lien itinéraire |

## 2. Axes traités
Voir AUDIT.md et DESIGN.md : lisibilité, parcours contacter et trouver la matière, formulaire étiqueté avec mise en garde, mentions légales, aide juridique.

## 3. Sweep et build
- Sloplint (10 URL, render) : 0 FAIL, 0 REFLEX ouvert, 2 WARN écartés, 32 waivers (44c, 59, 77), 9 NOTE. Avant : 92 FAIL, 89 REFLEX.
- Kept : « nothing recorded » ; les 2 WARN signalent que les HTML d'origine sauvegardés ne sont pas rendus, donc non comparés. Liens et champs non vérifiés par l'outil.
- Retraits et reformulations : commentaires `dropped` et `reworded` en tête de page.css.
- Captures : `.hallmark/shots/` (dev), planches QA-build.md. Build : 14 pages, `dist/avocat-lothe/legacy/`, noindex et pied KYW sur toutes les pages.

## 4. QA de la phase 3 (auto-revue, pas de sous-agent)
- Corrigé, bloquant : `\u00a0` affiché en toutes lettres sur 4 pages (à propos, aide juridique, honoraires, mentions) et dans des attributs ; remplacé par l'espace insécable réelle. Vérifié : aucune occurrence dans dist/, capture de À propos à 390.
- Corrigé : « Règles professionnelles » coupé en plein mot à 1024 et 1440 sur Mentions ; titre remplacé par « Déontologie ». Vérifié par capture.
- Contrôlé : 404.html réel (l'alerte de contraste du rapport de captures portait sur la 404 brute du serveur, non revérifiée par axe) ; pas de débordement à 320.
- WARN d'audit « ttf/otf font shipped » : polices chargées depuis Google Fonts (format choisi selon le navigateur). Les héberger sur le site serait préférable pour le RGPD : non fait.
- Contrastes « à revoir » d'axe sur l'accueil (5) : non tranchés par mesure ; rien d'illisible sur les captures, sloplint sans FAIL.

## 5. Faits manquants et contrôle déontologique
Placeholders : aucun. Absents ou retirés : téléphone (0472/43.63.43 sur le site contre 0472 43 16 06 à la BCE, à confirmer), « 6 avocats » (2017), seuils d'aide juridique, PDF anciens.
Grep § 9 sur dist/ : « expertises » (page Honoraires, mot du cabinet pour une prestation, conservé) ; « 6% » une fois par page, hors texte visible (CSS en ligne). Rien d'autre.
Points à faire valider : tarif horaire médian de 110 € et TVA 21 % (publiés par le cabinet) ; assureur Ethias (publié) ; « toutes les juridictions francophones de Belgique » (phrase du cabinet).

## 6. Matériel à demander
Portrait et logo en haute définition ; numéro de téléphone confirmé. La photo qui améliorerait le plus : un portrait récent au cabinet.

## 7. Leçon structurelle
Voir data/usage/avocats-1/lecons-proposees/avocat-lothe.md.
