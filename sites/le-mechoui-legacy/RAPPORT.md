# Le Méchoui · variante legacy · 2026-12-17

## 1. Approche conservée vs site d'origine
| | Origine | Legacy |
|---|---|---|
| Type | site de commande Takeaway, carte + avis | one-page + avis, contact, mentions (routes gardées) |
| Hero | carte en tête | « Counter » : titre + prix par catégorie (carte au premier écran) |
| Nav | classique | edge-aligned, menu Popover sous 60 rem |
| Carte | liste | switcher à 7 onglets, sans JS les 7 panneaux sont visibles |
| Animations | aucune | aucune (thème Ink : pas de reveal) |
Dérogations : waive 8 (original = page de carte), waive 83 (une photo de substitution).

## 2. Axes traités
Voir AUDIT.md et DESIGN.md (72 cases). Phase 3 : tête d'avis séparée du corps (FAIL 44d), waivers 44c et 79 sur contact et mentions.

## 3. Résultat sloplint (4 URL, --render tourné)
Before : 176 FAIL, 27 REFLEX. After : 1 FAIL (34, faux positif : `html, body { overflow-x: clip }` vit dans base.css/page.css, scrollWidth = largeur à 375 et 1440), 0 REFLEX, 5 WAIVED (8, 83, 44c, 79), 1 DISMISSED (F4), WARN 77 (pages courtes) et kept « nothing recorded ». Build : OK, 5 pages ; noindex et kyw-footer présents sur toutes les routes ; `pnpm index` OK.
Captures ciblées : /404.html, /contact/, /mentions-legales/, /avis/ : 0 violation axe, pas de débordement. Le défaut axe 4,36:1 de la « 404 » de l'agent captures vient de la 404 brute de serve.mjs, pas du site.

## 4. Reviews
Hero review et finish review en auto-notation (`self`, pas d'outil Agent). Jury non lancé. Écart : la tête de /avis/ laisse un vide avant les avis, non recapturé après le dernier ajustement (`sec--suite`).

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Photo tajines | accueil sous le hero | stand-in Wikimedia (Emna Mizouni, CC BY-SA 4.0), `data-placeholder` | photo du restaurant |
| Horaires | contact, accueil | slot `.fill` « à confirmer » | horaires réels |
| Avis 5/5, 752 avis, 3 citations | accueil, avis | repris du site d'origine, mot pour mot (espaces avant virgule du texte source conservées) | à vérifier |
| Téléphone | pied, contact | +32 494 48 83 89 (dossier) ; fixe 081 73 96 06 à confirmer | confirmation client |
| E-mail | absent | non affiché | à fournir |

## 6. Demande de matériel
Photo la plus utile : façade ou salle du Méchoui (hero de l'accueil, 1600x1000 min). Ensuite un plat de couscous (carte, 1200x800).

## 7. Leçons
Voir data/usage/test-4/lecons-proposees/le-mechoui.md.
