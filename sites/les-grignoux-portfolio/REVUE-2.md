# Revue portfolio · Brasserie Sauvenière (Les Grignoux) · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une brasserie de cinéma vert pomme et anthracite, un hero typographique « Un plat, un verre, un film », une table de tirages photo à déplacer, une carte en ticket et un bandeau d'état calculé à l'heure de Bruxelles.

Scores /10
- Design 7 : hero et alternance vert pomme / crème / anthracite inchangés et propres (`home/planche.png`) ; eyebrows et prix de formules minuscules restent (F3).
- Usabilité 8 : 7 pages x 1440, 390 et 320 px : 0 débordement, 0 cible < 24 px, 1 seul h1, 11 URL internes et ressources en 200, tel / mailto / Facebook conformes au dossier.
- Créativité 7 : table de tirages déplaçables (5 tirages, tous de la Sauvenière) et bandeau d'état fiable, y compris les jours fériés.
- Contenu 8 : plus aucune phrase de travail (0 occurrence de « dossier », « cette maquette », « à confirmer », « équipe » dans les 7 pages) ; faits et carte inchangés depuis la passe 1 (0 écart) ; typographie française encore non traitée (F3).
- Technique 8 : build OK (QA-revue2, rc 0, dist 13:05 postérieur à src), 0 erreur console, 0 requête en échec sur 21 contextes (7 pages x 3 largeurs), LCP mobile 1084 ms et CLS 0,003 (QA), axe : seulement `landmark-no-duplicate-contentinfo` et `region` (modérés).

## Vérification des corrections annoncées (REVISION-1)
| Point | Résultat | Preuve |
|---|---|---|
| F1-1 phrase « dossier » | OK | grep `dist/` : 0 occurrence ; `cinema/` : carte sans prix |
| F2-1 terrasse + horairesNote | OK | `terrasse/` : « Pour une date ou une question, écrivez à contact@grignoux.be. » ; `venir/` : « Horaires du 1er avril au 31 décembre. Dernier verre… » (conforme à `donnees.json` : horaires_note) |
| F2-2 signature d'accueil | OK | DOM : 5 tirages Sauvenière (salle, escalier, banquettes, comptoir, baie, projecteurs) ; 3 vues du Caféo sous « Les autres maisons » de `/histoire/` (capture `g2-planche.png`, tirages lisibles à 1440 et 390) |
| F2-3 terrasse | OK | 1 seule photo, légende « photo illustrative, pas une vue de la terrasse » (alt identique) ; cadrage propre à 1440 et 390 |
| F2-4 `<title>` histoire | OK | « La maison \| Brasserie Sauvenière » |
| F2-5 fériés + libellé | OK | 17 sondes `page.clock` : 25/12 11:30 « Fermé, ouverture à 12:00 », 12:30 « Ouvert jusqu'à 23:00 », 23:30 fermé ; 24/12 23:30 « jusqu'à 00:00 » ; 1er janvier, 1er et 14 mai, 25 mai, 21 juillet 2026, lundis de Pâques 2026, 2027, 2028 : ouverture 12:00 ; jours voisins non fériés : horaire normal ; « Ouvert tous les jours » remplace « 7 jours sur 7 » |

## Findings (aucun F0, F1 ni F2)
**F3-1 · Espaces insécables (reste de F3-1 passe 1, non traité)** — 0 U+00A0 sur 7 pages ; 1 à 3 occurrences de « mot + espace + : ! ? ; » par page (« À table ! », « Faites glisser… : »). Remplacer par U+00A0, y compris à l'intérieur des « » (ex. « brailleux »).
**F3-2 · Eyebrows (non traité)** — « LE MENU » au-dessus de « Ce qu'on pose sur la table », « LES FORMULES » (`g2-planche.png`, bas droite), « HORAIRES ET ADRESSE » : supprimer ou fondre dans le titre.
**F3-3 · Prix des formules (non traité)** — « 15 € » et « 30 € » en ~12 px dans les cartes jaunes de l'accueil : reprendre la pastille verte de `/cinema/`.
**F3-4 · Bandeau défilant hors repère `region`** — axe modéré sur 21 contextes ; `aria-hidden` ou `role="region"` libellé sur `.marquee`. `landmark-no-duplicate-contentinfo` : faux positif du paquet `kyw-footer`, à laisser.
**F3-5 · Bandeau hors saison (nouveau, hypothèse)** — le dossier ne donne les horaires que « du 1er avril au 31 décembre » (janvier à mars « à confirmer ») ; le bandeau annonce « Ouvert jusqu'à 23:00 » toute l'année. Acceptable en maquette ; sinon, hors saison, afficher seulement les horaires indicatifs.
**F3-6 · Répétitions (audit)** — bloc « Horaires du jour… Place Xavier Neujean 12 » sur 7 pages et « 11:00 à 23:00 cuisine 12:00 à 21:00 » 3 fois sur l'accueil et `/venir/` : normal pour un pied de page, ignorer.

Faux positifs écartés : QA « 404 color-contrast serious, cible 128 x 20 » non reproduit (axe : 0 violation sérieuse sur `404.html`, 0 cible < 24 px) ; WARN robots/sitemap (fichiers présents, 200) ; « logo absent » de mon script (sélecteur `.kyw-signature` inexistant en DOM) : `img[src*=kyw-signature]` présent sur les 7 pages.

## Ce qui est bien (à ne pas casser)
1. Le hero typographique et ses pictos au trait, sans photo inventée.
2. La table de tirages (5 vues de la Sauvenière) et la barre de navigation basse sur 390 px.
3. L'intégrité des données : carte de 41 plats exacte, horaires bar et cuisine distincts, bandeau d'état juste y compris les jours fériés belges.

## Réserves
Non revérifiés : carte des 41 plats (inchangée depuis la passe 1), reduced-motion et survols (captures QA `r-*`, `h-*` de la passe 1 et 2, 0 texte caché). Captures lues : `home/planche.png` (QA) et `g2-planche.png` (7 vues ciblées) ; planches `les-grignoux-item` et `404` du QA non rouvertes (mesures `report.json` : 0 console, 0 requête en échec).
