# Rapport · installation-electrique-d12

Concept : après un PV négatif à l'achat, le site décompte les 18 mois, comme un calendrier où l'on barre les mois.

## QA (phase 3)
- Corrigé : noms accessibles des cases-liens (le numéro visible fait partie du nom) ; pied de page de l'entreprise en région nommée (un seul `contentinfo`) ; tiret demi-cadratin des horaires remplacé ; montants insécables avant « € ».
- Vérifié sur les 12 pages à 1440, 1024, 390 et 360 px : débordement 0, aucune image cassée, un seul h1, 0 erreur console ; axe 0 violation à 1440 et 390.
- Audit : 0 FAIL, 20 WARN (phrases répétées par les blocs de rappel et les légendes, robots.txt et sitemap attendus à la racine du domaine et non sous le sous-dossier).
- Mesures du build (accueil, avant corrections d'accessibilité) : LCP mobile 1,4 s, CLS 0, clavier sans blocage.
- La violation de contraste signalée en 404 dans QA-build.md venait de la page 404 racine du dépôt, servie par `serve.mjs` pour une adresse inconnue, pas de celle du gabarit.

## Placeholders
- Voir `nonProuves` dans `site.ts` (slogan, rayon de zone, urgence, délais, certaines photos de service) ; description meta composée par KYW.
- Certifications : « à confirmer », marquées illustratives.

## Ce qui manque
- Certifications réelles, délai hors vente, envoi du formulaire.
- `/realisations/` pèse environ 2,2 Mo (12 photos).

## Leçons structurelles
- Une case-lien numérotée ne porte pas d'`aria-label` différent de son texte : numéro puis texte `.sr-only`.
- Deux `<footer>` de premier niveau (entreprise + KYW) déclenchent axe : le pied d'entreprise est une région nommée.
