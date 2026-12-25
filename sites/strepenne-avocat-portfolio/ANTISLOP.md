# ANTISLOP · strepenne-avocat · portfolio (avocat-v3, 25/12/2026)

Impeccable 4.13.20 : avant 26 signalements (16 slop, 14 distincts) ; après 15 (8 slop, 10 distincts).
Fichiers de src touchés : `components/Fourche.astro`, `data/site.ts`, `styles/base.css`.

## Textes réécrits
| fichier | avant (mot pour mot) | après |
| --- | --- | --- |
| components/Fourche.astro | {nom de la voie} : l’une des matières préférentielles de Me Laurent Strepenne. | L’une des matières préférentielles de Me Laurent Strepenne. |
| components/Fourche.astro | En parler : impôts directs / En parler : impôts indirects | Prendre rendez-vous (nom accessible : « Prendre rendez-vous : Impôts directs / indirects ») |
| data/site.ts | … les prestations de services, et non sur les revenus. | … les prestations de services. |

## UI et qualité
- Flèche décorative « → » (CSS) du lien de l'accroche retirée.
- Rebond des jalons (`cubic-bezier(.34,1.56,.64,1)`, 2 règles) remplacé par la sortie douce du site.
- Liseré latéral des champs au focus retiré (contour 3 px mesuré au navigateur) ; liseré de l'état du formulaire passé en haut.
- Interlignage porté à 1,3 : citation, secteurs, libellés des jalons.
- Boucles : `gsap.ticker` de Lenis et du chargeur seulement, aucun mouvement de repos ; rien à changer.

## Gardé
- `italic-serif-display` (8) : italique d'accent EB Garamond du gabarit, DA protégée.
- `cramped-padding` « coords » (6) : faux positif (marge latérale par `.wrap`, hauteur 44 px).
- `tight-leading` 1,2 (1) : titre.
- « Une question, besoin d’un conseil ? Contactez-moi. », accroche et présentation : mots du cabinet, question non adressée à une personne en difficulté.
- Cartes des secteurs à trait supérieur : tracé prévu par DESIGN.md.

## Contrôles
- Build OK ; contrôle métier : seules les alertes « préférentiel » d'avant (fiche annuaire, justifiées).
- 1440 et 390 (accueil, matières, contact, voie choisie) : débordement 0, aucune erreur. Faits inchangés.
- La pleine page 1440 ne dessine pas la fourche (artefact de capture) ; la vue écran la montre entière.
