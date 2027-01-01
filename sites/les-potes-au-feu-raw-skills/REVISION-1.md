# Révision 1 · les-potes-au-feu raw-skills (revue REVUE-1 : 0 F0, 7 F1, 8 F2, 4 F3)

Preuves : mesures Playwright à 360x740, 390x844, 844x390, 960x700, 1024x768, 1280x720, 1440x900, 1920x1080 ; axe et `scrollWidth` sur 4 pages à 5 largeurs (0 violation, 0 débordement) ; captures ciblées ; grep dans `dist/`. Build par `scripts/q.sh` : exit 0.

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| F1-1 disques à initiale | corrige | deux assiettes photo (07, 05) + liste typographique des services (index.astro, site.css) | capture accueil 390 et 1440 |
| F1-2 h1 sur l'anneau | corrige | assiette et corps du h1 recalés (site.css) | bord droit texte / bord gauche assiette : 425/512 (1024), 531/677 (1280), 598/720 (1440) ; « à quatre mains, » sur une ligne à 1280 et plus |
| F1-3 trait sur « Voir le menu » | corrige | trait placé dans le cadre de l'assiette (index.astro, site.css) | aucune intersection avec h1 ni lien aux 8 tailles |
| F1-4 premier écran | corrige | tailles bornées en svh, bloc paysage court | bas des actions : 734/740 (360), 595/720 (1280), 370/390 (844 paysage) |
| F1-5 rangées au clavier | corrige | plus de défilement horizontal : grilles empilées (site.css, mouvement.css) | axe : 0 violation à 360 et 390 |
| F1-6 bon cadeau | corrige | lien « Demander un bon cadeau » (site.ts, carte.astro) | grep `bon-cadeau-en-ligne.html` dans dist/carte |
| F1-7 « toute la table le partage » | corrige | fin de phrase supprimée (carte.astro) | grep dist : 0 |
| F2-8 jours du midi | corrige | « mercredi et vendredi midi » sur formule et lunch (site.ts) | capture accueil et carte |
| F2-9 anneaux derrière le texte | corrige | Marli retiré (horaires, frise), masqué sur la citation mobile | captures |
| F2-10 disques vides | corrige | photos (carte, fin d'accueil), filets colorés dans le menu | captures |
| F2-11 faux plan | corrige | plan supprimé, titre « Nous trouver » (infos.astro) | grep dist : 0 |
| F2-12 h1 et adresse | corrige | h1 « Horaires et réservation », « Avenue de la Plante 4 » | grep dist : 0 ancienne forme |
| F2-13 surtitres | corrige | retirés des sections d'histoire, d'équipe et de cuisine ; gardés sur les plats et les ouvertures de page | captures |
| F2-14 section équipe | corrige | h2 « En salle aussi, une affaire de potes » et phrase du dossier (les-potes.astro) | capture |
| F2-15 en-tête mobile | corrige | logo réduit, compactage au défilement avec hystérésis et marge compensatrice | 117 px avant ; 104 au repos, 92 après défilement |
| F3-16 à 19 | non traités | hors périmètre de la révision ciblée (F0, F1, F2) | |

Bilan : 15 corrigés, 0 refusé, 0 impossible. Aucune publication lancée (phase de test).
