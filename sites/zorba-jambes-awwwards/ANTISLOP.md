# Anti-slop : zorba-jambes, awwwards (23/12/2026)

## Mesure (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 46 | 40 | 6 | 7 |
| après | 45 | 39 | 6 | 7 |

## Changements
- Texte : accueil, maison, carte, réservation, 404 et pied (chutes à deux-points, triade, formules, tautologie, surtitre du pied).
- UI : capitales espacées des libellés en casse de phrase ; chiffres de chapitre sans zéro initial ; halos hors néon retirés (statut, puces, dates).
- Qualité : `--t-xs` 13 px ; pastille de statut 2 cycles ; courant et respiration du tube bornés à 4,8 s par page.

## Faits corrigés (source)
- Bouton « Écrire un e-mail » avec objet « Demande de réservation » retiré : réservation uniquement par téléphone (flyer, `carte-img/carteA4_Page_1.png` ; donnees.json `reservation`).
- « service compris » retiré : absent de la carte et du dossier.
- Feta : « fromage de chèvre » (donnees.json, carte).
- « Chaque plat » servi avec salade et accompagnement : limité aux plats et grillades (carte A4).
- Ajoutés : « prévenez le serveur en cas d'allergie » (carteA43) ; 6 personnes au maximum par table le soir (flyer, dossier.md) ; cuisine fermée à 14 h et 22 h (flyer).
- Vérifiés : 73 lignes et prix conformes à donnees.json ; aucun avis ni réservation en ligne affichés.

## Signalements gardés
- `dark-glow` : néon bleu (tube, enseigne, CTA, prix et téléphone au survol), signature de DESIGN.md.
- `repeating-stripes-gradient` : nappe à carreaux (DA).
- `low-contrast` #f3ece0 sur #5e8bff : faux positif (survol vérifié au navigateur : encre #19110f sur bleu).
- `cramped-padding` `.panneau` : le filet vertical du tube touche le haut par construction.
- « L'enseigne brille aux heures de service » : titre du concept.

## À savoir
- DESIGN.md §36 (courant continu) est caduc : repos borné à 4,8 s.
- Le statut « Ouvert / Fermé » ignore les jours fériés.
- Horaires : le flyer annonce salle jusqu'à 15 h et 23 h ; horaires du site officiel gardés.
