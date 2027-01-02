# Revue raw-skills · Les Potes au Feu · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 3 F2, 6 F3)

Lecture en une ligne de l'idée du site : le menu unique des deux chefs raconté en assiettes à marli coloré, avec le bœuf confit en assiette rouge comme objet central.

## Scores /10
- Design : 7. Héros propre de 960 à 1920 (h1 séparé de l'assiette, trait hors du texte) ; cassé en tablette portrait.
- Usabilité : 7. Plus de rangée à défiler, bon cadeau relié, réservation partout ; à 768-834 px le CTA principal est sous la ligne de flottaison.
- Créativité : 7. Le motif de l'assiette tient sur les cinq pages, sans disque vide ni faux plan (la 404 garde une assiette vide, voulue).
- Contenu : 8. Faits conformes au dossier, plus de condition inventée, jours du midi présents ; une faute (« retrouvaille »).
- Technique : 9. Axe 0 violation, 0 débordement, 0 erreur console et 0 lien interne mort sur 5 pages à 9 tailles ; CLS 0 ; LCP mobile bridé 1,1 à 1,9 s.

## Vérification des 15 corrections annoncées (REVISION-1)
| id | état | preuve |
|---|---|---|
| F1-1 disques à initiale | tenu | deux photos et liste typographique (pleines pages 390 et 1440) |
| F1-2 h1 sur l'anneau | tenu | bord droit h1 / bord gauche assiette : 425/512 (1024), 531/677 (1280), 598/720 (1440) |
| F1-3 trait sur « Voir le menu » | tenu | aucune intersection trait/texte du héros aux 9 tailles |
| F1-4 premier écran | **partiel** | tenu à 360x740 (bas 734), 844x390 (370), 1280x720 (595) ; raté de 768 à 834 px (finding 1) |
| F1-5 rangées au clavier | tenu | grilles empilées, axe 0 à 360 et 390 |
| F1-6 bon cadeau | tenu | lien présent, URL en 200 |
| F1-7 « toute la table le partage » | tenu | 0 occurrence dans dist |
| F2-8 jours du midi | tenu | accueil et carte |
| F2-9 anneaux derrière le texte | **partiel** | horaires et frise corrigés ; citation seulement sous 720 px (finding 2) |
| F2-10 disques vides | tenu | photos et filets colorés |
| F2-11 faux plan | tenu | supprimé, « Nous trouver » |
| F2-12 h1 et adresse | tenu | « Horaires et réservation », « Avenue de la Plante 4 », JSON-LD compris |
| F2-13 surtitres | tenu | gardés sur les plats et les ouvertures |
| F2-14 section équipe | tenu | h2 et phrase du dossier |
| F2-15 en-tête mobile | tenu | 104 px au repos, 92 après défilement, sans oscillation (voir finding 10) |

## Findings

### F1 (majeur)
1. **Accueil en tablette portrait : premier écran hors gabarit** (`src/styles/site.css:84`, bloc à deux colonnes à partir de 960 px seulement, ligne 259). Assiette en `width: 100vw` avec marge haute `-18vw` : son haut passe sous l'en-tête (-43, -52, -55 px pour un en-tête de 95). Bas du h1 / bas des actions : 1028 / 1175 à 768x1024, 1087 / 1234 à 820x1180, 1102 / 1250 à 834x1112. « Réserver une table » et « Voir le menu » sont hors écran, « à Namur » est au ras du bord. Correction : entre 720 et 959 px, borner l'assiette par la hauteur (par ex. `width: min(100%, 48svh)`, sans marge négative) ou passer en deux colonnes dès 720 ; mesurer à 768x1024, 820x1180, 834x1112.

### F2 (mineur)
2. **Anneau rouge derrière la citation Michelin de 768 à 1024 px au moins** (`site.css:314`, le masquage s'arrête à 719 px). Captures à 768, 844 et 1024 : l'arc traverse « « Un restaurant », « les plans » et « déborde ». Correction : masquer ou écarter `.citation .marli` jusqu'à 1279 px.
3. **Faute de français : « À chaque retrouvaille, autour d'un verre »** (`src/pages/les-potes.astro:40`). « Retrouvailles » ne s'emploie qu'au pluriel ; le site du client écrit « leurs retrouvailles ». Correction : « À chacune de leurs retrouvailles, autour d'un verre, … ».
4. **Carte (accueil `#bons`, signatures) : cadres d'assiette effondrés avant chargement des images** (`site.css:301`, `.signatures__liste .assiette { margin-inline: auto }`). Avant chargement, le cadre mesure 17x17 px à 360 et 21x21 px à 844x390, avec une image de largeur 0. La page grandit quand les images arrivent : risque de saut sur connexion lente (non observé : CLS 0 en haut de page). Correction : `width: 100%` sur ce cadre.

### F3 (finition)
5. h1 en colonne étroite : « mains, » isolé sur l'accueil à 390 px ; « Un seul / menu, / quatre / services » et « Deux / potes, / quatre / mains » à 1440 avec beaucoup de vide à droite du texte (`site.css:126`, `max-width: 12ch`).
6. Anneau encore derrière le h1 et le chapeau de la carte à 390 px, et derrière le titre de la 404 (lisible, opacité faible).
7. Apostrophes droites toujours présentes (F3-16 de la passe 1, non traité).
8. « se la raconte » toujours deux fois sur Les Potes (`site.ts:60`, `les-potes.astro:59`) ; le chapeau et le premier paragraphe répètent « l'histoire d'une rencontre » (F3-17, non traité).
9. Le bœuf confit apparaît deux fois sur l'accueil (héros et rangée du menu), puis en ouverture de la carte.
10. Compactage de l'en-tête mobile : le contenu descend de 8 px au passage du seuil (marge compensatrice de 20 px, `site.css:315`, pour 12 px de réduction). Correction : `.75rem`.

## Ce qui est bien (à ne pas casser)
1. Le héros bureau et paysage : h1, assiette et trait ne se touchent plus, CTA visible à 1280x720 et 844x390.
2. La carte : liste des services à filets colorés, prix, suppléments, jours du midi et lien de bon cadeau.
3. La page Infos : tableau midi/soir, téléphone en grand, liens de plan honnêtes à la place du faux plan.

## Périmètre et hypothèses
Build non relancé (QA-revue2 : exit 0, `dist/` inchangé depuis). Mesures Playwright sur accueil, carte, les-potes, infos et 404.html à 360, 390, 768, 844, 960, 1024, 1280, 1440 et 1920 px ; tablettes 820 et 834 en plus. Mention, pied KYW, `noindex`, `lang`, JSON-LD avec horaires : présents sur les 5 pages. Lien d'évitement au premier Tab : présent (le « non » du QA est un faux positif). « Partiel » sur F1-4 : la tablette portrait n'était pas dans les tailles citées en passe 1, je la classe au même niveau que le défaut d'origine.
