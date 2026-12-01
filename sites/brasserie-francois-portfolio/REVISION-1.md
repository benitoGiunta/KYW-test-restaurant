# Révision 1 · brasserie-francois · portfolio (F2 seulement, aucun F0/F1)

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F2-1 | corrige | `pages/carte.astro` : « En semaine, le chef propose aussi un menu du jour. » | grep `dist/carte/index.html` : phrase présente, « à demander sur place » absent (0) |
| F2-2 | corrige | `data/site.ts` : « le pavé de bœuf vient de La Boucherie de la Ferme, à Pondrôme » | grep `index.html` et `histoire/index.html` |
| F2-3 | corrige | `data/site.ts` : carte enfant « Le même buffet. » ; capacité déplacée dans le chapeau de `pages/brunch.astro` (dossier l. 21, brunch) | grep « centaine » : 1 occurrence, page brunch |
| F2-4 | corrige | `data/site.ts` : « 6 : 25 € · 9 : 38 € » | grep `index.html` et `carte/index.html` |
| F2-5 | corrige | `pages/carte.astro` : h2 « La carte » et h2 « Boissons » remplacés par des ancres vides (`#carte`, `#boissons` conservées) | mesure Playwright 1440 px : carte = 1 h1, 0 h2 |
| F2-6 | corrige | `styles/base.css` : sous 768 px, l'en-tête passe sur deux lignes, nav des 5 entrées en défilement horizontal ; `--header-h: 4.8rem` pour les onglets sticky | 390 et 360 px : 5 liens, `scrollWidth` = largeur de fenêtre ; header 76,5 px, onglets collés dessous (top 76,8 px) ; capture défilée |
| F2-7 | corrige (minimal) | `pages/histoire.astro` : surtitre « Notes relevées » (la section, avec « à confirmer » et mention de fiches tierces, est conservée) | mesure : eyebrow « Notes relevées » |
| F2-8 | corrige en partie | surtitres supprimés : accueil Brunch, La salle de réceptions, La maison ; `brunch` Salle de réceptions ; `histoire` Nos principes. Gardés : « Horaires », « Accès » (étiquettes qui n'ont pas le même texte que le titre) | mesure : eyebrows restants accueil/brunch/histoire |
| F2-9 | refuse (assumé) | accueil = ardoise complète est le concept de `DESIGN.md` ; la phrase d'horaires du bandeau est une copie `aria-hidden` du marquee | non modifié |

F3 traités au passage (peu coûteux) : F3-1 heures en « 12 h à 15 h » (helper `heure()` dans `data/site.ts`, JSON-LD inchangé) ; F3-2 bandeau « ouvre demain à 12 h » et paragraphe « Ouvert dès 10 h, repas dès 12 h » (dossier l. 34) ; F3-3 formule creuse retirée. Non traités : F3-4 (padding bas), F3-5 (loader mobile 2 599 ms, non remesuré), F3-6 (faux positif).

Build : OK (`scripts/q.sh revision-build pnpm build:site`, 7 pages). Pas de QA complète ni de revue 2 (consigne). Hypothèse : la nav mobile en défilement plutôt qu'un burger, pour garder la barre fixe et l'ardoise. `DESIGN.md` inchangé.
