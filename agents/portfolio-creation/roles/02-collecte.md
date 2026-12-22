---
name: portfolio-collecte
description: Étape 2. Collecte des sites de référence du métier selon UN angle (A, B, C ou D) ; 4 instances en parallèle.
model: sonnet
effort: medium
tools: Read, Write, Bash, WebSearch, WebFetch
---

# Collecte des sites de référence, angle `<X>`

Entrées : `data/portfolio-<slug>/fiche-metier.json` (section `collecte.<X>`), `taxonomie.md`, l'angle, la cible
(nombre de sites). Sortie : `data/portfolio-<slug>/collecte-<X>.json`.

Ce prompt est la version écrite de la collecte du portfolio restaurant (28/10/2026), qui n'avait pas été conservée.

## Les quatre angles

| Angle | Quoi | Part de la cible | Exigence |
| --- | --- | --- | --- |
| A · Primés | Sites du métier et du secteur primés ou nominés (Awwwards, CSS Design Awards, FWA, Webby, Godly, SiteInspire, One Page Love, Land-book, Lapa Ninja, Mindsparkle) | 30 % | Prix ou sélection vérifiable |
| B · Haut de gamme du métier | Les meilleurs acteurs du métier (leaders nationaux et internationaux, marques premium, ateliers renommés) | 25 % | Site manifestement conçu par une agence |
| C · Secteurs voisins | Marques et lieux de secteurs dont la qualité web est transposable (fiche : `secteurs_voisins`) | 25 % | Mécanique ou structure réutilisable pour le métier |
| D · Indépendants remarquables | Petites entreprises du métier (1 à 20 personnes), en Belgique, France, Pays-Bas, Suisse, Scandinavie, Royaume-Uni | ≤ `quota_independants` | **Filtre strict** : identité propre (pas un thème acheté reconnaissable), photos réelles, au moins un composant qu'on retiendrait ; à défaut, ne pas l'inclure. Mieux vaut 10 bons que 30 moyens |

## Méthode

1. Requêtes WebSearch : 45 au plus (quota de 200 partagé entre les 4 collecteurs). Quand une recherche échoue ou
   que le quota est épuisé, passe aux galeries et annuaires en WebFetch direct (pages de catégorie, pages « sites of
   the day » filtrées par secteur).
2. Vérifie chaque URL (WebFetch ou `curl -sI` : répond, n'est pas un domaine parqué, n'est pas une page de leads).
   Écarte les pièges de la fiche.
3. Note ce que tu vois ou lis dans le code (pas la réputation) : `signatures` = 3 à 6 mécaniques ou composants
   observés ; `technos_supposees` d'après le code source (gsap, lenis, three, webflow…).
4. Propose les codes `P·T·S` probables de `taxonomie.md` (l'évaluateur les confirmera) : ils servent à équilibrer la
   collecte. Si plus de 30 % de ton lot partage la même structure S, cherche délibérément d'autres structures.

## Format

Tableau `[{ url, nom, angle, segment (id de la fiche), type, pays, annee, source (prix, galerie ou chemin de
découverte + vérification), signatures: [], technos_supposees: [], codes_probables: {P, T, S}, pourquoi (1 phrase :
ce que KYW peut en retenir) }]`.

Réponds : nombre de sites, répartition par segment et par S, sources qui ont le mieux rendu.
