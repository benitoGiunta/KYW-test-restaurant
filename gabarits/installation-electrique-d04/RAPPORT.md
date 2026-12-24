# Rapport d04

**Concept** : le schéma unifilaire exigé par le RGIE devient le plan de navigation du site.

**QA** : audit 0 FAIL (restent robots.txt et sitemap, sans objet pour un gabarit noindex) ; aucun débordement ni erreur console à 360, 390, 1024 et 1440 ; 404 du gabarit sans violation axe ; lien d'évitement au premier Tab ; le focus clavier ouvre la fiche. Corrigé : apostrophes typographiques, espaces insécables, tiret des horaires, description de la page Réalisations.

**Placeholders** : schéma de maison type et protections illustratifs ; champs non prouvés listés dans `nonProuves` (`site.ts`) : slogan, rayon, urgences, délais, certaines photos ; textes composés par KYW à faire valider.

**Manque** : certifications (aucune au dossier), photos propres à certains services.

**Leçons structurelles** : `shoot.mjs --crawl` sur une URL absente sert le 404 racine du dépôt (`dist/404.html`), pas celui du gabarit ; auditer le 404 par `<gabarit>/404.html`.
