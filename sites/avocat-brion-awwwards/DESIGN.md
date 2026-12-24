# DESIGN.md : Yvon Brion, variante awwwards

## Brief
- Sujet : Yvon Brion, avocat indépendant au barreau de Namur depuis 1971.
- Publics : particuliers (famille, divorce), personne citée devant un tribunal (pénal, roulage), créanciers ou assurés, confrère ou notaire qui oriente. Public souvent âgé ou stressé.
- Métier du site : appeler, prendre rendez-vous, trouver sa matière, venir au cabinet.
- Ressources : textes du site actuel (dont 2 textes de matière), 1 photo de Namur. Aucun portrait exploitable.
- Contraintes : statique, `base`, déontologie avocats, aucun contenu inventé. Sections absentes faute de faits : honoraires, horaires, aide juridique, équipe, déroulé du premier rendez-vous.

## Concepts (originalité / adéquation / faisabilité / portabilité)
1. **Bon pour accord** (métaphore du travail). Phrase : rien ne s'engage avant que vous ayez coché. Mise en page : un fil vertical de cases. Verbe : valider. Typo : grotesque vivante et lisible. Palette : encre de signature. Signature : paraphe SVG qui se trace dans la case. Ancre : « les actions procédurales se feront après validation de celles-ci par le client ». Échange : la phrase vient du texte propre du cabinet. Notes 4/5/5/2. **Retenu** : seul concept ancré dans un engagement écrit par le cabinet.
2. **Les arches** (lieu : pont de Jambes). Verbe : traverser. Ancre : photo du site. Échange raté (tout cabinet de Namur). 3/3/4/4. Écarté ; détail gardé : la photo en bandeau plein cadre.
3. **Le registre de 1971** (système formel). Verbe : inscrire. Ancre : inscription au barreau. Risque : la durée érigée en argument chiffré (déontologie § 2). 3/2/5/3. Écarté ; détail gardé : le parcours en registre.

## Concept Card
- Idée : les décisions se prennent avec le client.
- Métaphore : le bon pour accord, la case que l'on paraphe.
- Signature (et recette) : le paraphe tracé à l'encre bleue dans chaque case, fil du dossier qui descend d'une case à l'autre (motion.md, tracé SVG `pathLength` + ScrollTrigger). Accroches : `[data-accord]`, `[data-fil]`.
- Émotion (3 premières secondes) : on garde la main.
- Verbe : valider.
- Capture : le titre « Les décisions se prennent avec vous. » face aux trois cases cochées.
- Ancre : « les actions procédurales se feront après validation de celles-ci par le client » (page Votre avocat).
- Théâtre : loader non (site d'urgence, le téléphone doit être là tout de suite) ; GL non (rien à déformer, lisibilité d'abord).

## Système
- Palette : `ground` #e8ebe9 (pierre de taille du quai), `ink` #0e2422 (Meuse à l'ombre), `muted` #445854, `line` #a9b6b1, `accent` #1d37c4 (stylo à bille), `curtain` #0e2422. Ni crème et terracotta, ni marine et or.
- Typo : Bricolage Grotesque (display) et Atkinson Hyperlegible Next (texte, choisie pour la lisibilité), 2 fichiers préchargés. Échelle `--t-mega` à `--t-xs`, corps 17 à 19 px.
- Grille 12 colonnes (4 au téléphone), lignes fortes aux colonnes 5 et 9. Trois espacements (`serre`, `ample`, `large`). Rayon 0.
- Mouvement (phase 2) : easing de l'engine ; tracé de case 0,5 s, décalage 60 ms ; hovers : boutons (inversion de fond), index des matières (paraphe qui apparaît), liens (soulignement qui s'écarte). Repos : immobile, décision assumée (un accord donné ne bouge plus ; public en stress).
- Compositions : hero asymétrique (titre et fil), bandeau plein cadre, index et registre, déclaration (devise), paire asymétrique, pied final avec case. Mobile : titre, appel, puis fil.

```
[ Les décisions se ........ ][ . ][ [x] Décider  ]
[ prennent avec vous.       ]     [  |           ]
[ [Rendez-vous] [Appeler]   ]     [ [x] Valider  ]
[========== Meuse, pont, citadelle ==============]
[ Trois domaines ][ Famille ..................[ ] ]
```

## Généricité
Un modèle générique mettrait une balance, du marine et trois cartes : remplacés par le fil de validation, l'encre bleue et un index avec registre.

## Sur-utilisation de la skill (phase 1)
- [x] 1. Trois concepts, territoires, notes, ancre, échange : § Concepts.
- [x] 2. Aucun exemple travaillé : § Concepts.
- [x] 3. Concept Card avec verbe : § Concept Card.
- [x] 4. Concept au pied (`Footer.astro`), matières (`matieres.astro`), rendez-vous (lien depuis les fiches ; la page elle-même reste sobre), 404 « Page non validée » (`404.astro`, case vide).
- [ ] 5. Moment signature : accroches posées (`Case.astro`), animation en phase 2.
- [x] 6. Palette 6 rôles et références : `tokens.css`.
- [x] 7. Aucun des défauts à éviter : § Système.
- [x] 8. Test de généricité : § Généricité.
- [ ] 9. Détails : favicon (`public/favicon.svg`), OG (`public/og.png`), pied, 404 faits ; sélection et focus en place via `engine.css` (sélection en encre, pas en accent : à ajuster).
