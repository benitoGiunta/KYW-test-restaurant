# Rapport · installation-electrique-d02

**Concept** : quatorze métiers montrés d'abord en tas de photos réelles, puis rangés au défilement, chacune dans la
ligne de sa situation.

## Placeholders et contenus composés
- Certifications « à confirmer » (pastille illustratif), classement par public « indicatif », textes des chapitres et
  description du site composés par KYW. Champs non prouvés listés dans `nonProuves` (`src/data/site.ts`).

## Ce qui manque
- Photos propres pour dépannage, conformité, batteries, vidéosurveillance, parlophonie, autoconstruction (la page
  montre un autre chantier réel, nommé).
- Accord du client sur les photos avant toute mise en ligne hors maquette ; envoi réel du formulaire ; robots.txt et
  sitemap (sans objet pour une maquette noindex).

## QA (phase 3)
- 0 FAIL d'audit, 0 erreur console, axe sans violation sérieuse sur la 404 corrigée ; aucun débordement sur les
  routes à 1440, 1280, 1024, 820, 390 et 360 ; premier écran (phrase, boutons, tas) complet à 1440x900, 1280x800 et
  1024x768. Mesures de l'agent captures : LCP mobile 1,7 s, CLS 0,048 (accueil).
- Corrigé : tirages non cliquables après retour en haut de l'accueil, 16 images chargées au téléphone (8 visibles),
  mot de chapitre coupé au téléphone, phrase d'accueil mobile, contraste du pied KYW, tiret des horaires.

## Leçons structurelles
- Une timeline au scrub remesurée (`invalidateOnRefresh`) ne porte pas d'état par `tl.set` : après un
  `ScrollTrigger.refresh()` en cours de course, le retour en arrière ne le rétablit pas. Utiliser `fromTo`, et pour
  une propriété non numérique (`pointer-events`) ne pas la piloter par GSAP.
- Une image masquée en CSS au téléphone mais `eager` est quand même téléchargée : la laisser en `lazy`.
