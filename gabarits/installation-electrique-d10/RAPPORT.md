# Rapport d10

Concept : une maquette de maison au trait où l'on déplace le soleil pour voir passer le courant, chaque appareil ouvrant son service.

## QA (phase 3)
- 13 routes à 1440 et 390 : 0 violation axe WCAG A/AA, 0 erreur console, `scrollWidth` 0.
- Audit : 0 FAIL, 4 WARN (deux phrases répétées, `robots.txt` et sitemap cherchés à la racine du serveur alors qu'ils sont sous la base du gabarit).
- Accueil : LCP mobile 1,2 s, CLS 0,001 ; Photovoltaïque : LCP mobile 1,0 s, CLS 0,032 (bureau).
- Clavier : 40 tabulations par page ; seul défaut, le champ date sans contour, corrigé par `:focus-within` (correction non revérifiée par capture).
- Corrigé aussi : photo en double sur la page Photovoltaïque, espaces insécables dans `site.ts`, `og.jpg` du socle remplacée, `apercu.png`.

## Placeholders
Les champs non prouvés sont marqués dans `site.ts` (drapeaux `illustratif`, `placeholder`, table `nonProuves`). Certifications : aucune au dossier, mention « à confirmer » marquée illustratif. Aides et équipe : non publiées. Description SEO : exemple.

## Ce qui manque
Droits des photos du client à confirmer, certifications et délai de réponse au devis, envoi réel du formulaire, méthode publiée pour les seules bornes.

## Leçons structurelles
- Une page service qui montre la photo phare puis la liste filtrée des réalisations affiche deux fois la même photo quand le dossier n'en a qu'une.
- Chromium ne dessine pas le contour `:focus-visible` sur un champ date : ajouter `:focus-within`.
