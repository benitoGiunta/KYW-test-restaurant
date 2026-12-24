# Avocates Paermentier & Comps : variante awwwards

**Concept** : « L'esperluette », deux pans (une avocate chacun) réunis sur une couture.
**Stack** : Astro 5 + GSAP + Lenis, sans OGL (rien dans le concept ne l'exige). Base `/paermentier-avocate/awwwards/`.
**Lancer** : `scripts/q.sh build pnpm build:site sites/paermentier-avocate-awwwards`, puis servir `dist/` avec `.claude/skills/awwwards/scripts/serve.mjs`.

## Scores (auto-notation, non indépendante, une seule passe)
Design 7,5 ; Usability 8 ; Creativity 7 ; Content 7. Pondéré 7,5 (estimation jury non retenue faute de critique neuf).
Freins : aucune photo du cabinet, texte sur les personnes réduit aux faits publiés, pages intérieures typographiques et sobres.

## Mesures (passe finale)
LCP mobile 860 ms, CLS 0, settledMs 2356, 60 fps (headless, peu significatif), pas de loader, 0 violation axe, 0 débordement (1440 et 390), 0 erreur console, noHoverChange et colorOnly vides (accueil), mouvement réduit : rien de caché ni d'animé. Audit : 0 FAIL, 1 WARN (« no sitemap » : contrôle à la racine du serveur de QA ; `sitemap-index.xml` existe sous la base et est lié).

## Corrigé en phase 3
- Cibles des liens de matières et « Avec ... » : 21-23 px, portées à 44 px et plus.
- Deux landmarks contentinfo (pied du site et pied KYW) : pied du site en `aside`.
- Lien de navigation de la page courante sans changement au survol.
- 404 : boutons collés au titre. Mentions : numéros coupés en fin de ligne.
- Image OG : esperluette coupée, recomposée.

## Points non résolus
- [jury] pas de critique indépendant : relancer `/jury` sur le site servi.
- [accessibilité] lien « Réalisé par » du pied KYW à 24 px de haut (paquet partagé, conforme AA 2.5.8, non modifié).
- [QA] la 404 n'est pas couverte par le rapport des captures (serveur local brut) : vérifiée à part sur `404.html`.

## Placeholders et hypothèses (à confirmer avec le cabinet)
Aucun contenu illustratif hors la mention du pied KYW. À confirmer : barreau d'inscription (non prouvé, « avocate » seul), e-mail (aucun publié, donc pas de formulaire), qu'Aline Comps exerce toujours à Malonne (siège de sa SRL à La Bruyère), honoraires (rien de publié, paragraphe général seulement), absence de photos.

## Décisions de théâtre
Pas de loader, pas de GL, pas de suiveur de curseur. Repos : seule l'esperluette bouge. Accessoire retiré : son flottement vertical sinusoïdal.

## Leçons structurelles
Sans outil Agent, pas de critique jury indépendant (proposée dans `data/usage/avocats-1/lecons-proposees/paermentier-avocate.md`).
