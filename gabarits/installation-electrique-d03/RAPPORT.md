# Rapport : d03

Concept : une journée de 7h00 à 23h00 sert de sommaire ; à chaque heure, un lieu éclairé par le client, le fond et la règle prenant la couleur de l'heure.

## QA (phase 3)
- Corrigé : meta description trop courte sur trois fiches de réalisation (commune de l'entreprise ajoutée depuis `site.ts`).
- Mesures (agent captures) : 0 erreur console, CLS 0, LCP mobile 1,35 s, aucun débordement, axe sans violation sur l'accueil et les services, clavier sans focus invisible ni piège.
- Audit après correction : 0 FAIL, 3 WARN (prix répété sur services ; robots.txt et sitemap cherchés sous le sous-chemin par l'audit).
- La violation de contraste signalée en 404 venait de la page 404 de la racine `dist/`, pas du gabarit ; `404.html` du gabarit : 0 violation.
- Captures refaites après correction : 404 du gabarit et aperçu de l'accueil seulement.
- Non corrigé : pendant la bascule du soir vers la nuit, contraste en transit d'environ 3,9:1 (au repos : 4,5 ou plus).

## Placeholders
- Teinte et puissance « non communiquée* » ; certifications « à confirmer » ; légendes d'heure (convention annoncée).
- Champs de `nonProuves` dans `src/data/site.ts` (slogan, rayon, plages d'urgence, entre autres) : non affichés ou marqués.

## Ce qui manque
- Teinte, puissance, années des chantiers, certifications et droits photos à confirmer par le client ; envoi réel du formulaire.

## Leçons structurelles
- `serve.mjs` est dans `.claude/skills/awwwards/scripts/`, pas dans `scripts/`.
- L'audit se lance sur l'URL servie avec le sous-chemin ; lancé sur le `dist/` du gabarit, tous les liens internes sortent en 404.
- La 404 capturée par le crawl est celle de la racine : contrôler `<gabarit>/404.html` directement.
