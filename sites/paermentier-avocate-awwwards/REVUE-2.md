# Revue awwwards · Christine Paermentier & Aline Comps · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 5 F3)

Idée du site : deux avocates, deux couleurs, une esperluette sur la couture ; on repère à qui parler selon sa question.

## Scores /10
- Design 7 : duo turquoise / prune conservé ; fiche Comps remise d'aplomb (`cabinet` 1440 et 768) ; pages intérieures sobres.
- Usabilité 8 : « Venir au cabinet » mène à l'adresse (bloc à 16 px du haut, 3 largeurs) ; accueil sans la liste répétée.
- Créativité 7 : signature typographique et rideau en deux pans ; le reste est une suite de listes à filets.
- Contenu 7 : aucun écart aux données ; redite retirée, insécables posées ; matière toujours mince faute de textes du cabinet.
- Technique 8 : 0 erreur console, 0 débordement (6 pages × 1440, 1024, 768, 390, 360), axe 0 violation (404, matières, cabinet), LCP mobile 860 à 892 ms, CLS ≤ 0,002 (QA-revue2.md).

## Vérification des corrections de REVISION-1.md : 9 sur 9 tenues
| Id | État | Preuve (passe 2) |
|----|------|------------------|
| R1 | tenu | `https://avocats.be/deontologie` répond 200 |
| R2 | tenu | 0 `.registre` sur l'accueil (5 largeurs), 1 sur la 404 ; les 6 lignes de la 404 s'affichent au défilement |
| R3 | tenu | HTML de `dist/` hors scripts, attributs compris : 36 insécables, 0 sécable |
| R4 | tenu | clic depuis accueil, avocates, matières à 1440, 390, 360, chargement direct et sans JS : `#venir` à 16 px ; la molette reprend ; ancres `matieres/#droit-penal`, `cabinet/#aline-comps` et retour arrière corrects |
| R5 | tenu | planche `rendez-vous` : « Au téléphone, décrivez brièvement l'objet de votre demande… » |
| R6 | tenu | planche `cabinet` : « Chaque matière est suivie par l'une des deux avocates… » |
| R7 | tenu sur la page | « au 21, place du Malpas, 5020 Malonne (Namur) » au premier écran mobile (reste l'image de partage, N1) |
| R8 | tenu | 404 : nom à 18,88 px, x = 728 (1440) ; 18 px à 360 |
| R9 | tenu | fiche Comps : nom, année, société, BCE puis matière dans la même colonne ; empilement propre à 390 et 360 |

## Contrôles
- Build : rc 0 (QA-revue2.md) ; aucun fichier de `src/` plus récent que `dist/`. `noindex, nofollow`, mention KYW et un seul `h1` sur les 6 pages.
- Grep déontologie § 9 : aucune occurrence texte (deux « 20% » de l'encodage de l'URL du plan). Pas d'avis, chiffre, promesse, « spécialiste », tarif ni formulaire.
- Liens internes et ancres : tous 200 ; OpenStreetMap et avocats.be 200. `kyngroup.be` (pied KYW partagé) : sans réponse depuis le conteneur, non vérifié.
- Clavier sur `/matieres/` : la tabulation continue après les six « Avec … » ; menu mobile : Échap ferme et rend le focus au bouton.
- Faux positifs du QA écartés : 404 « contraste » et cible 128×20 = 404 générique de `serve.mjs` à la racine (`404.html` du site : axe 0, aucune cible < 24 px) ; `keyboard.stuck` sur matières ; WARN robots.txt / sitemap de l'audit.

## Findings

### F0
Aucun.

### F1
Aucun.

### F2
1. **N1 · image de partage périmée** · `public/og.png` (copiée dans `dist/`).
   - Preuve : l'image (capturée à 03:27, avant la révision) affiche encore « reçoivent place du Malpas, à Namur » ; la page dit « au 21, place du Malpas, 5020 Malonne (Namur) » depuis R7.
   - Correction : régénérer `og.png` depuis l'accueil actuel (idéalement sans navigation ni boutons, voir R13), puis rebâtir.

### F3 (restent de la passe 1, hors périmètre de la révision)
2. **R10** : titre de l'accueil coupé après « à » à 768 (« Deux avocates à / Malonne. ») ; lier par U+00A0.
3. **R11** : adresse en italique sur `rendez-vous/` (planche, `m-01` à `m-04`) ; `font-style: normal`.
4. **R12** · `src/data/site.ts` : précisions de droit (règlement collectif de dettes réservé aux non-entreprises ; administration des biens liée à l'état de santé ou à la prodigalité).
5. **R13** : `og.png` est une capture avec navigation ; le canonical de la 404 pointe vers `/404/`, qui répond 404.
6. **R14** : rideau plein écran à chaque navigation.

## À confirmer avec le cabinet (pas des défauts)
E-mail (aucun publié) ; barreau d'inscription (non prouvé par source officielle, donc absent des mentions) ; présence d'Aline Comps à Malonne ; responsable du traitement pour les deux SRL.

## Ce qui est bien (à ne pas casser)
1. Le duo turquoise / prune avec l'esperluette, et sa version empilée au téléphone.
2. La retenue factuelle : rien d'inventé, matières dans les mots du cabinet.
3. L'arrivée sur les ancres (avec et sans JavaScript, retour arrière compris).
