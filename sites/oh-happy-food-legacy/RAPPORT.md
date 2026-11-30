# Oh Happy Food · variante legacy · 2026-11-30 (phase 3, QA)

## QA (source : QA-build.md, captures de l'agent captures ; planche accueil relue)
- Build : 10 pages, noindex et kyw-footer présents partout. Console 0 erreur, 0 requête en échec, pas de débordement horizontal (1440, 375), CLS ~0.
- Audit : 0 FAIL, 21 WARN.
- Corrigé : focus visible sur le lien des rangées de services (outline porté par le lien, plus seulement par la rangée) ; `og:image` et `twitter:card` ajoutés à toutes les pages ; double paysage `contentinfo` levé (pied du site en `role="group"`, le pied KYW reste le seul contentinfo). Axe sur la 404 : 0 violation de contraste restante, seule la violation de landmark a été trouvée puis corrigée.
- Vérification : build rejoué, `og:image` présent dans les pages, `role="group"` présent ; axe ciblé sur la 404.
- Non traité : cibles tactiles des liens de pied (21 px) à la souris seulement (44 px sous `pointer: coarse`) ; pas de robots.txt/sitemap (maquette noindex) ; phrase répétée « Enfants de 6 à 12 ans » sur /our-services/ (contenu d'origine) ; sloplint complet, finish review par agent frais et jury non rejoués (budget).

## Placeholders
- Réseaux sociaux : « à renseigner par Gwen ». Photo d'`og:image` : tartines banane réutilisées faute d'image de partage dédiée.
- Photo qui manque le plus : portrait de Gwen en atelier (hero de À propos).
