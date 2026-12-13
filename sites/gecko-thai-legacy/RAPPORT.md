# Gecko Thai Kitchen · variante legacy · 2026-12-13

Phase 3 (QA). Périmètre réellement couvert : lecture des planches home et namur, correction des mesures hors seuil, rebuild, contrôle ciblé. Le sweep sloplint complet, la finish review et le jury n'ont pas été relancés (voir § 3 et § 4).

## 1. Approche conservée vs site d'origine
| | Origine | Legacy |
|---|---|---|
| Type | multi-pages, 6 routes + cartes | idem, 9 pages (routes gardées) |
| Hero | accueil qui choisit entre deux adresses | Index (conservé), cellules orange et bleue |
| Nav | barre haute | slab sticky, bouton Menu sous 60rem |
| Animations | statique | un reveal par script, aucun masquage sans JS |

## 2. Axes traités (AUDIT.md)
Voir DESIGN.md (24 cases cochées, 0 non cochée). Non traités : photos de salle ou façade (absentes chez le client).

## 3. Résultat sloplint
Hero stage (phase 2) : 0 FAIL, 0 REFLEX, 3 WARN. Sweep complet de la phase 3 : non relancé ; audit de build : 0 FAIL, 81 WARN (journal `.logs/gecko-thai-legacy-build-audit.log`). Build : OK, 9 pages, noindex et `kyw-footer` présents sur toutes les routes (grep).

## 4. Reviews et QA
- Planches home et namur (desktop et mobile) lues : mise en page correcte, pas de débordement, menu mobile et horaires lisibles.
- CLS mobile 0.14 sur namur : non reproduit en défilement local (0 décalage) ; cause probable, passage swap des polices Google sans métriques de repli. Correction : polices de repli `Jost Fallback` et `Karla Fallback` (size-adjust, overrides) dans `tokens.css`. Vérifié par capture ciblée avec polices retardées : CLS 0.0004 (namur), 0.001 (accueil). Les polices Google n'étaient peut-être pas chargées dans l'environnement : la mesure valide le repli, pas la police finale.
- Focus « invisible » sur le lien téléphone de namur : faux positif ; mesuré, outline 2 px encre sur fond orange, `:focus-visible` vrai.
- 404 (axe, contraste 4,36:1) : concerne la réponse brute de serve.mjs et la note du pied KYW (paquet partagé, non modifié). La vraie `404.html` a un h1 et un titre.
- « Survol sans changement » sur le wordmark, « couleur seule » : liens soulignés au survol, pas de correction.
- Entrée ajoutée à `.hallmark/log.json` (manquait).
- Ancien site mieux sur : rien de relevé.

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo de salle ou façade | aucun slot | absente | photo du client |
| Avis | aucun repris | n/a | n/a |
Aucun `.fill` ni `data-placeholder`.

## 6. Demande de matériel
La photo qui améliorerait le plus la page : façade ou salle de Namur (1600 x 1000) pour la page namur ; idem Grez-Doiceau.

## 7. Leçons structurelles
Proposée dans `data/usage/test-4/lecons-proposees/gecko-thai.md` (mode figé).
