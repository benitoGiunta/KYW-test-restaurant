# Le D'Arville · variante legacy · 2026-12-18

## 1. Approche conservée vs site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Type | site vitrine multi-pages (restaurant, Barabas, séminaires, traiteur, chèque cadeau) | idem, 9 routes statiques conservées |
| Hero | visuel d'accueil | Stage : titre colonnes 1-5, façade en vigne vierge colonnes 6-12 |
| Nav | menu horizontal | barre sticky d'une ligne, menu `popover` plein écran sous 60rem, pilule « Réserver » |
| Carte | pages menus et carte | switcher de menus clavier, carte en lignes (sans script, panneaux empilés) |
| Animations | aucune notable | still : aucun reveal (thème Hedgerow) |
Dérogation : aucune de macrostructure ; waivers 44c, 83 (CSS).

## 2. Axes traités
Voir AUDIT.md : tous les axes traités en phases 1 et 2 (thème, nav, boutons, carte, mobile, mouvement). Non traités : heures exactes des services (donnée absente).

## 3. Résultat sloplint
Before : 1923 FAIL, 785 REFLEX. After (8 routes, rendu) : 0 FAIL, 0 REFLEX ouvert, 8 WAIVED (44c x5, 83 x1, 62 reveal), 4 WARN 77 confirmés (pages courtes), notes 58. Kept : non comparé (sloplint ne rend pas les pages du site d'origine, WARN). Build : passe, 9 pages, `pnpm index` passé. Pied KYW et noindex vérifiés sur les 9 pages.
Corrections de cette phase : lien de pied coupé à 1024, écarts de sections, tête des pages intérieures.

## 4. Reviews
Finish review : non lancée en sous-agent (pas d'outil Agent), auto-notation `self` sur les planches de l'agent captures. QA captures : 0 erreur console, 0 violation axe sur accueil et carte, LCP < 1,1 s mobile, CLS ≤ 0,016. La violation axe de la « 404 » est la réponse brute de serve.mjs (faux positif connu) ; la vraie `404.html` a h1, noindex et pied. Ce que l'ancien site faisait mieux : rien de relevé (contenu repris tel quel).

## 5. Placeholders et faits manquants
| Élément | Où | Valeur | À remplacer par |
|---|---|---|---|
| Heures des services | Horaires (accueil, réservation) | « à confirmer » | heures exactes midi et soir |
| Modalités de commande | traiteur-noel | « à confirmer » | modalités du traiteur |
| Montants et modalités | cheque-cadeau | « à confirmer » | montants réels |
| Capacités et tarifs | seminaires | « à confirmer » | capacités et tarifs |
Aucun avis ni chiffre inventé. Faits repris du dossier : 200 m, 5 suites et chambres, 18 €, 23 h (Barabas).

## 6. Demande de matériel
Photo la plus utile : l'équipe en salle ou en cuisine au service (le chef figure déjà devant l'entrée). Autres : salle de séminaire, chèque cadeau, carte de menus, polices Prata/Manrope en woff2 locales (audit : ttf/otf servis par Google Fonts).

## 7. Leçons structurelles
`.pagehead` avec `min-height` aggrave 44a ; un `max-content` dans une grille de pied provoque un FAIL 34 à 375 : limiter les corrections de pied à `min-width: 60rem`.
