# Thaï Café Forest (sabai-sabai) · variante legacy · 18/12/2026

Phase 3 (QA), mode test : aucune correction de source nécessaire, build final OK (`scripts/q.sh build`, 3 pages, noindex et `kyw-footer` sur toutes les routes, `pnpm index` OK).

## QA (d'après QA-build.md, planche accueil relue)
- Console 0 erreur, 0 requête en échec, pas de débordement horizontal (desktop et mobile), pas de piège de focus, focus toujours visible, mouvement réduit sans texte caché, 0 FAIL audit.
- Axe : 0 violation sur accueil et carte. 404 : `color-contrast` (4,36:1) sur `.kyw-footer__note`, fourni par `packages/kyw-footer` (non modifiable ici, absent des deux autres pages). À corriger dans le paquet (texte #55646a sur #F3F2EF).
- CLS mobile accueil 0,113 (seuil 0,1) sous 4x CPU et 4G lente : très probablement le swap des polices Google (display=swap). Non corrigé (polices distantes, pas de fichier local pour ajuster les métriques). Desktop 0,059.
- 68 contrastes « à vérifier » sur l'accueil (texte sur photo/surfaces sombres) : planche relue, lisibilité correcte ; non vérifiable automatiquement.
- Cibles < 24 px desktop : 8 (liens de la carte/pied), 0 en mobile (44 px sous pointeur grossier).
- Survol 404 : 2 liens sans réaction visible (page minimale).
- Poids : accueil ~1365 KB, polices 455 KB (WARN audit : réduire les graisses).

## Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photos salle et façade | crédits du pied | « à fournir » | photos du restaurant |
| Téléphone | contact, horaires | 02/888.80.80 (numéro central de la chaîne) | numéro direct de Forest |
| Réservation | boutons | lien thai.cafe/fr/reserver | formulaire propre si souhaité |
| Photos des plats | accueil, carte | issues de menu.thai.cafe | photos libres de droits du client |

## Non traité (phases 1-2 inchangées)
Sweep sloplint, finish review sous-agent, DESIGN.md 72 cases, log : voir ETAT.md ; entrée du log `.hallmark/log.json` déjà présente.
