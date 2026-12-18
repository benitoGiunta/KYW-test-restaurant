# Grains de Folie · variante legacy · 2026-12-18 (QA, phase 3)

## 1. Corrections QA
| Constat (QA-build.md / sloplint) | Correction | Preuve |
|---|---|---|
| CLS accueil 0,297 desktop (rangée `.fit` posée par JS) | `min-height` réservé sur `.hero h1` (≥ 60rem, en `svh`) | CLS mesuré : accueil 0,095 desktop, 0 mobile ; /a-propos/ 0,070 desktop, 0 mobile |
| Audit : lien interne 404 `'%20+%20telHref%20+%20'` (HTML d'une chaîne JS de devis.astro) | message construit en DOM (`createElement`), plus de balise dans la chaîne | devis : le message s'affiche, plus de faux lien |
| sloplint FAIL 6a (hero en `vh`) | `svh` | sloplint accueil : 0 FAIL |
| sloplint FAIL 26a : anneau de focus papier sur le bouton du bandeau (papier sur papier) | anneau papier seulement dans le menu popover ouvert | 0 FAIL sur 7 URL |
| sloplint FAIL 44d à 1920 : hero fini à 1150 px | plaque plafonnée `max-height: 32svh` (≥ 60rem) | hero 924 px à 1440 avec 36svh, réduit ensuite à 32svh (non remesuré) |
| 404 : axe contraste `.kyw-footer__note` 4,36:1 | non reproduit : couleur calculée #55646a (≈ 5,6:1) sur le footer partagé ; mesure faite pendant une transition. Paquet `kyw-footer` non modifié. | à revérifier |

## 2. Sloplint
Before 208 FAIL, 90 REFLEX → après (7 URL) 9 FAIL, 20 REFLEX → après correctifs : 1 FAIL corrigé ensuite ; accueil seul : 0 FAIL, 2 REFLEX (44c 24 px au-dessus du pli avant dernier réglage, 77 section « Références » mince). Reste ouvert (non levé) : REFLEX 59 (écarts de sections 40 à 85 px sur pages intérieures), 78 (têtes de section petites sous un hero de 84 px), 44a/44c sur pages intérieures (hero court), 77 (Équipe, Références). Render : tourné. `kept` : « nothing recorded », 2 WARN (`site-actuel/index.html` non rendu). Après dernier réglage 32svh, sloplint complet non relancé (budget).

## 3. Contrôles
Build OK, 8 pages, `noindex` et `kyw-footer` présents sur les 8 ; `pnpm index` fait. Revue finish : non faite (pas d'outil Agent), hero review `self` en phase 2. Gates jugées sur captures, checklist DESIGN.md et entrée de `$LOG` : non faites (budget test).

## 4. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Prix des formules | /formules/ | « sur devis » | tarifs réels |
| Adresse | contact, clôture | siège BCE Namur ; site actuel à Ciney | adresse d'accueil confirmée |
| Second téléphone | contact | +32 497 02 13 46 | à confirmer |
| Références clients | accueil | noms en texte « cités sur le site actuel » | accord des clients |
| Formulaire de devis | /devis/ | `data-endpoint=""`, n'envoie rien | endpoint réel |
| Blog, Job | menu d'origine | abandonnés | contenu |
| Horaires, ancienneté | partout | non affichés | données fiables |

## 5. Matériel
Photo qui manque le plus : une grande photo de buffet ou de salle dressée en paysage (≥ 2400 x 1600) pour la plaque du hero ; portraits d'équipe (écartés) ; 26 photos sur 33 non utilisées (galerie non faite).

## 6. Leçons
Réserver la hauteur d'un titre ajusté par JS (min-height) évite l'essentiel du CLS ; les chaînes HTML dans un script inline sont crawlées comme liens par l'audit.
