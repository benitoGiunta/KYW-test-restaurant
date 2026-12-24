# Rapport : BDS Avocats, variante awwwards (24/12/2026)

## QA
- Build OK ; audit 0 FAIL, 4 WARN justifiés : répétitions sur /cabinet/ (matières et mandats communs à plusieurs avocats, données du cabinet) ; « no sitemap » (sitemap-index.xml est produit et lié, faux positif sous base).
- Accueil (shoot.mjs, mobile bridé) : LCP 1756 ms, CLS 0, 60 i/s, axe 0 sérieuse, 0 débordement, 0 requête échouée, réduit : 0 texte caché.
- CLS à 390 et 360 px : 0 sur les 7 pages (script Playwright ciblé).
- `invisibleFocus input` : faux positif (radio masqué, l'anneau est porté par le libellé, `.choix label:has(input:focus-visible)`).

## Corrigé en phase 3
1. CLS mobile 0,256 : l'en-tête passait sur deux lignes avant l'arrivée des polices (une ligne forcée dès 360 px, préchargement de Switzer 600).
2. Contraste de la mention du pied (4,36:1).
3. Liens isolés de l'accueil hauts de 23 px (44 px désormais).
4. Mentions : « Règles professionnelles » chevauchait la colonne de texte.
5. Image OG : les têtes étaient coupées ; recomposée depuis la photo d'équipe.

## Score (self-score, non indépendant)
Aucun outil Agent : pas de critique neuf ni de seconde passe. Estimation : Design 7,5 ; Usability 8 ; Creativity 7 ; Content 8. Design et Creativity sous la cible : mouvement volontairement limité à la sélection de matière (public en situation de stress), pied de page lourd et répétitif sur les pages courtes (404, mentions). Pour monter : un critique indépendant, puis un pied compact plus dessiné.

## Placeholders
Aucun. Seule mention illustrative : celle du pied KYW.

## À confirmer avec le cabinet (rien d'affiché à ce titre)
- La photo d'équipe montre 9 personnes alors que le site du cabinet présente 8 avocats : le titre « Huit avocats » suit la liste publiée ; identifier la neuvième personne avant diffusion.
- Dates d'inscription non publiées pour certains avocats (non affichées).
