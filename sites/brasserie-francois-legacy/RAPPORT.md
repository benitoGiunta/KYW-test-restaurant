# Brasserie François · variante legacy · 2026-11-30 (phase 3, QA)

Périmètre de cette passe : QA corrective (phase 3 du test). Le tableau d'approche détaillé et la checklist 72 cases restent dans DESIGN.md et AUDIT.md (phases 1-2).

## 1. Corrections
| Constat | Correction | Vérification |
|---|---|---|
| sloplint 49a : nav, « Réserver une table », « Notre carte » etc. sur 2 lignes à 1024 px | menu repliable dès 72rem (au lieu de 60rem), `white-space: nowrap` sur nav, boutons, tél. | capture 1024 : nav sur une ligne (Menu), sloplint 0 FAIL 49a |
| 49a/49b à 320 px : bouton « Réserver une table », tél. de la barre fixe | nowrap, padding et corps réduits sous 24rem | capture 320 : barre fixe sur une ligne |
| 49a à 320 px : index de la carte (3 libellés longs) | une ligne + ellipse + `title` complet | capture 320 de /la-carte/ |
| Cibles QA-build trop petites (4 liens 19-22 px) | `.link` et lien du bandeau en `min-height: 28px` | build, pas de recapture complète |
| 72 : texte collé au bord de `.schedule__row` | `padding-inline: var(--space-xs)` | sloplint : 0 REFLEX 72 |
| Waiver 8 « malformed » | réécrit au format `waive N · preuve · raison` | sloplint : 17 WAIVED |

## 2. Résultat sloplint (--render, 6 URL, genre atmospheric)
Avant corrections de cette passe : 41 FAIL, 25 REFLEX (255 / 118 au Before). Après : **3 FAIL, 0 REFLEX, 17 WAIVED**.
- FAIL restants = faux positifs connus : 34 (`overflow-x: clip` présent en base.css:2 et page.css:11) ; 50 (`{boissons.categorie}` est une expression Astro, pas un mot ; `overflow-wrap` posé) ; 24a était réel, corrigé (0 restant).
- REFLEX levés par waiver motivé : 59 (écarts 64 px des pages courtes), 77 (sections minces contact/réserver/brunchs), 49b (lien de pied « Salle de réceptions et réunions » à 320 px), 8 (séquence conservée).
- Kept : « nothing recorded » ; WARN : sources du site d'origine non rendues (.hallmark/site-actuel) : non comparées.

## 3. QA navigateur (captures de l'agent « captures », lues par planche)
Accueil : 0 erreur console, 0 requête en échec, axe 0 violation, 41 `contrastNeedsReview` non confirmés, LCP 392 ms / 908 ms, CLS 0,12 / 0,14, pas de débordement horizontal (vérifié aussi à 1024, 320 et 1440 après corrections). Noindex et `kyw-signature` présents sur les 7 pages du `dist/`. Page 404 : h1 « Page introuvable » (dev server). Audit : 0 FAIL, 46 WARN polices (TTF/OTF et variables 375 Ko) non traités.
Non refait : captures complètes, finish review par sous-agent (pas d'outil Agent), jury, log `.hallmark/log.json` déjà écrit en phase 1. Reviews : auto-notation `self` uniquement.
CLS 0,12-0,14 au-dessus du seuil 0,1 : cause non investiguée (probablement polices swap), à examiner.

## 4. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| E-mail | contact, pied | info@brasseriefrancois.be (`data-placeholder`) | adresse confirmée |
| Carte des vins | la-carte | lien vers le site d'origine | transcription |
| Lien de réservation | barre fixe, /reserver/ | Zenchef rid 369303 (tiré du HTML d'origine) | à confirmer |
| Brunch 2027 | brunchs | prix repris du site d'origine | à valider |
| Formulaire | /reserver/ | `data-endpoint` vide | endpoint réel |
| Avis, partage | — | volontairement absents | avis vérifiés |
| Texture grain, légendes, crédits photo | global | non validés | validation client |

## 5. Demande de matériel
Photo qui améliorerait le plus la page : une vue de la salle à l'heure du service (hero et clôture), en 2400 px de large, crédit libre.

## 6. Leçon
Proposée dans `data/usage/test-3/lecons-proposees/brasserie-francois.md`.
