# Revue raw-skills · NE5T Hôtel & Spa (restaurant Intuition) · passe 1

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site (avant DESIGN.md) : la maison est un mur de pierres taillées et numérotées ; chaque bloc de contenu est une pierre qu'on repose.

Scores /10
- Design : 7. Palette nuit, pierre et or et Cinzel cohérents, joints entre sections ; mais l'accueil a des pierres vides qui ressemblent à des images manquantes.
- Usabilité : 7. Téléphone visible partout, aucun lien interne mort ; en-tête mobile collant de 117 px.
- Créativité : 6. L'idée des pierres est propre à la maison, la signature « Démonter le mur » ne fait presque rien.
- Contenu : 6. Faits sobres et sourcés, mais les « ou » de la carte ont disparu et une procédure est inventée.
- Technique : 8. 5 pages x 2 largeurs : 0 violation axe, 0 erreur console, 0 débordement, noindex et logo KYW partout ; LCP mobile 1,09 s (QA).

Contrôles faits : axe complet, débordement, console, liens internes et structure sur accueil, carte, maison, infos et 404.html à 1440 et 390 px (le QA n'avait pas capturé maison, infos ni la vraie 404 ; sa violation de contraste « 404 » vient de la 404 racine de `serve.mjs`, pas de ce site).

## Findings

F0 : aucun.

### F1 majeurs

1. **F1-1 · T-faux : la carte perd les choix « ou ».** `src/pages/carte.astro` l.47-60. Preuve : `dossier.md` (menu de décembre) donne « Saint-Jacques … **ou** Foie gras », « Bar de ligne **ou** Volaille », « Boule de neige **ou** Brioche » ; le texte de `dist/…/carte/index.html` ne contient aucun « ou » entre les plats (capture `carte-1440`). Un client comprend que les deux plats sont servis à chaque service, et « la cuisine compose » (l.25) le renforce. Correction : un séparateur « ou » visible entre les deux plats des services 02, 03 et 05, et retirer « la cuisine compose ». `donnees.json` n'a pas de champ pour ces choix : les porter dans `site.ts`.
2. **F1-2 · Signature sans effet et pierres vides.** `src/pages/index.astro` l.64-78, `src/styles/mouvement.css` l.58-60. Preuve : « Démonter le mur » ne fait qu'écarter et pencher un peu les pierres et poser des étiquettes N° 06 à 09 (captures avant/après à 1440 et 390) ; rien n'est démonté ni révélé. Au repos, 4 pierres sont des aplats beiges vides (planche `home` d-04), avec des chiffres « 17 », « 04 », « 22 » sans explication, qui cohabitent avec « N° 03 » sur la même pierre après le clic. Correction : remplir ces pierres (photo ou fait réel) et donner au geste un résultat (par exemple chaque pierre retournée montre un fait sur la rénovation), sinon supprimer bouton et chiffres ; une seule numérotation.
3. **F1-3 · T-invente : « Les heures de service vous sont données au moment de réserver. »** `src/pages/infos.astro` l.36. Aucune source ne décrit cette procédure ; le dossier dit « Heures exactes : inconnu » et `donnees.json` marque les jours « à confirmer ». Le tableau omet en plus lundi et mardi. Correction : « Heures à confirmer au 081 58 88 88 » (ou heures illustratives marquées comme telles) et deux lignes « Lundi / Mardi : fermé ».

### F2 mineurs

4. **F2-1 · Répétitions sur La maison.** La phrase « Une ancienne ferme en carré qui surplombe la Meuse, à deux pas de la citadelle. » apparaît deux fois à l'identique (chapeau et pierre 01) ; « maison de famille » trois fois (pierre 03, titre l.46, liste) ; « près de dix ans … pierre par pierre » repris mot pour mot de l'accueil. Correction : « Quatre pierres » doit dire autre chose que le chapeau ; titre des valeurs différent de la liste.
5. **F2-2 · Presse ambiguë et liste bancale.** `src/pages/maison.astro` l.64-67. Le seul titre mis en grand commence par « Fin de service à la Plage d'Amée » : sur le site d'un restaurant, on lit « fin de service ». « Aussi dans DH, … KMO / Déco. » répète DH et affiche « KMO / Déco ». Correction : lien sobre (« La DH, 9 octobre 2025 : la maison Gersdorff continue de mijoter », sans guillemets de citation si le titre est raccourci), retirer DH de la liste, « KMO, Déco ».
6. **F2-3 · Avis sur les chambres en très grand sur la page du restaurant.** `maison.astro` l.53-54 : « lits extrêmement confortables » est la plus grosse citation du site. Correction : la réduire et la placer près du lien « les chambres », ou la retirer.
7. **F2-4 · Plan d'accès inventé.** `infos.astro` l.57-70. Le schéma SVG place la Meuse sous la maison et la citadelle à droite, sans mention « schéma » ; d'après les GPS du dossier, la Meuse serait plutôt de l'autre côté de la citadelle (à vérifier sur OpenStreetMap). Correction : orientation vérifiée et légende « Schéma non à l'échelle », ou retirer le schéma et garder « Ouvrir le plan ».
8. **F2-5 · En-tête mobile trop haut.** 117 px collants à 390 px (mesure), soit 14 % d'un écran de 844 px, sur toutes les pages. Correction : une seule rangée (ou rangée de navigation non collante), 72 px au plus.
9. **F2-6 · Mois en dur.** « Ce mois-ci » (`index.astro` l.38), « Dans les assiettes de décembre » (l.52), « Menu de décembre » (`carte.astro` l.23 et description). La revue a lieu le 30/12/2026 : « Ce mois-ci » sera faux dans deux jours. Correction : « Menu de décembre 2026 » partout, sans « Ce mois-ci ».
10. **F2-7 · Remplissage et formules non expliquées.** `carte.astro` l.47-48 : « Le menu, pierre après pierre » / « Chaque service se pose sur le précédent. Les prix sont ceux des formules ci-dessus, sauf mention. » ne renseigne pas. Correction : dire comment composer (les choix « ou ») ; ne pas inventer quels services comptent dans la formule en 3 ou 4, écrire de le demander seulement si le site source le dit.
11. **F2-8 · Allergies absentes.** Le site source demande de les signaler à la réservation (`dossier.md`, « Infos pratiques ») ; aucune page ne le dit. Correction : une phrase sous la carte et près du téléphone de la page Venir.
12. **F2-9 · Étiquette « N° » au-dessus de presque chaque titre.** Accueil, carte, maison, infos (« N° 01 Entrée », « N° 02 À table », « N° 03 On en parle »), en plus des 01-04 sur les pierres et de 17/22. Motif générique qui affaiblit le concept. Correction : garder la numérotation là où elle ordonne (services du menu), la retirer des titres de section.

### F3 finitions

13. Bouton d'en-tête bureau : « Réserver␣␣une table », espace double visible (`src/layouts/Base.astro` l.97, le `gap` flex s'ajoute à l'espace).
14. Meta descriptions de 186 caractères (accueil) et 171 (maison) ; viser 160 au plus.
15. Carte, service 05 : la photo d'un dessert aux fraises accompagne « Boule de neige » (pomme) et la brioche ; elle passe pour le plat de décembre. La déplacer hors de la liste.
16. Pied de page : la colonne des jours s'intitule « Services » (`Base.astro` l.111) ; « Horaires » est plus clair. Tableau de la page Venir : les cases sans service sont des aplats muets à l'écran ; y mettre « fermé » ou un tiret.
17. Accueil, bloc réservation : « en terrasse ou en salle » (`index.astro` l.96) en plein hiver ; « Midi ou soir, dites-nous combien vous serez. » suffit.

## Ce qui est bien
1. L'ouverture : façade de nuit, nom, adresse et « Réserver par téléphone » au premier écran, à 1440 comme à 390 px, contenu visible en mouvement réduit.
2. La page Venir : numéro en très grand, tableau midi/soir lisible, photo de la porte « Intuition ».
3. La carte : trois formules avec prix en tête, descriptions complètes, suppléments exacts ; aucun avis, note ou distinction inventé sur le site.
