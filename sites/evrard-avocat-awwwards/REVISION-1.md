# Révision 1 · Avocats Evrard (awwwards), sur REVUE-1.md

Vérification : build OK ; script Playwright ciblé à 1440 et 390 (7 pages, `.logs/evrard-rev1-verif.log`) : 0 erreur console, 0 débordement, 1 seul `<footer>` ; grep sur `dist/`.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F0-1 | corrigé | conditions ajoutées : véhicule automoteur soumis à l'assurance obligatoire ; « Selon les circonstances… » (site.ts) | grep dist : 1 occurrence de chaque |
| F0-2 | corrigé | titre « La convocation devant le tribunal de police », texte neutre, lien vers la matière, sans bouton d'appel (index.astro) | « Vous avez reçu » : 0 |
| F1-3 | corrigé | après transition : défilement vers l'ancre, position conservée au retour (engine/index.ts, astro.ts, scroll.ts) | 11 liens des deux voies à 1440 et 390 : 0 écart, aller et retour |
| F1-4 | corrigé | ligne « Photos : Avocats Evrard » retirée (Base.astro) | grep « Photos : » : 0 |
| F1-5 | corrigé | bande de route retirée (index.astro) | « 03-route » : 0 ; capture accueil |
| F1-6 | corrigé | famille en une ligne « contactez-nous » ; « nos tarifs sont forfaitaires » (matieres.astro, honoraires.astro, description comprise) | « mentionne aussi », « indique pratiquer » : 0 |
| F1-7 | corrigé | h2 « Titre de spécialiste », phrase accordée (index.astro) | « deux matières » : 0 |
| F1-8 | corrigé | « Vérifiez dans vos contrats d'assurance si vous disposez d'une protection juridique. » (honoraires.astro) | ancienne phrase : 0 |
| F2-9 | corrigé | sous 48 rem, ratio 5/2 (Namur) et 5/3 (casque) (site.css) | à 390 DPR 3 : 1,09 et 1,19 pixel de fichier par pixel d'écran |
| F2-10 | corrigé | lien vers https://avocats.be/fr/deontologie, donné par le site du cabinet (mentions.astro) | grep dist : 1 |
| F2-11 | corrigé | rideau 0,35 + 0,45 s, intro lancée pendant la sortie (setup.ts, index.ts) | rideau parti à 792 ms (1440), 797 ms (390) |
| F2-12 | corrigé | pied compact sur accueil, Le cabinet, Rendez-vous (Base.astro) | 0 panneau au pied de ces 3 pages |
| F2-13 | corrigé | `.pied` en `<section aria-label>` (Base.astro) | 1 `<footer>` par page (axe non relancé) |

F3-14 à F3-18 : non traités (hors périmètre F0 à F2). Non mesuré : ancres en mouvement réduit après transition, contraste, LCP.
Bilan : 13 corrigés, 0 refusé, 0 impossible. Publiable, sous réserve de la revue suivante.
