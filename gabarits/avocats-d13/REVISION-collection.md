# Révision finale avocats-d13 « Lamelles des matières » (revue de collection, 23/12/2026)

Source : `data/portfolio-avocats/REVUE-COLLECTION.md` § 7 (d13) et § 9 (défauts communs 2 et 3). Build final :
`scripts/q.sh d13-build node scripts/build-site.mjs gabarits/avocats-d13` (17 pages, OK). Captures ciblées
Playwright (port 4613, 1440×900, 1024×768, 390×844, 360×640, mouvement réduit) : 0 erreur de console.

| # | Correction | Statut | Preuve |
|---|---|---|---|
| 1 | F2 design : neuf chapitres à composition unique | **fait** | voir ci-dessous |
| 2 | F2 usabilité : textes superposés en mobile pendant la bascule | **fait** | captures `mv-120/450/750` |
| 3 | F2 contenu : `matieres/penal/` intro recopiée ; `avocats/` porte « 05 » | **fait** | grep + compteur de phrases |
| 4 | F2 contenu : premier rendez-vous (durée, coût, visio `null`) | **fait** | grep « à préciser par le cabinet » |
| C2 | Défaut commun 2 : « Finacier » | **déjà fait** (site.ts : « Droit Pénal Financier ») | 0 occurrence dans `dist/` |
| C3 | Défaut commun 3 : aucune valeur inventée au premier rendez-vous | **fait** (même correction que 4) | |

## 1. Compositions (dans le système : aplats chartreuse/noir, Cabinet Grotesk 900, lamelles)
- `lib/cabinet.ts` : chaque chapitre reçoit une composition en cycle `gauche` (chiffre à gauche), `droite` (texte à
  gauche, chiffre à droite), `partage` (écran partagé : 42 % droit dans l'aplat opposé, chiffre en haut, titre plus
  grand, ligne d'appui filetée Avocats / Situations publiées / Mémos tirée des données). Tons toujours alternés : P5 est
  visible dans chaque capture de chapitre impair (03, 09 : panneau noir à chiffre chartreuse).
- I3 : portrait détouré d'un avocat de la matière posé devant le chiffre (couche), sur les 7 chapitres qui ont un avocat
  avec photo ≥ 400 px (rotation Bayet / de Fauconval, jamais deux fois de suite) ; aucun sur 05 pénal (sans nom) ni 09
  (Me Pierard sans photo). Sur fond noir, version `contour-*.webp` (filet chartreuse de 4 px cuit par PIL) pour que le
  costume sombre ne se perde pas.
- Mesures (1440, 1024, 390) : pastille ∩ portrait = non, pastille ∩ texte = non, `scrollWidth - innerWidth` = 0 aux
  trois largeurs ; la pastille lit le bon aplat sur le panneau opposé (`sur=noir` sur 03 et 09, `clair` sur 06).
  360×640 : marque ≥ 41 px (sous l'en-tête) sur les 9 chapitres après la règle « téléphones courts » (appui masqué,
  chiffre à 17vh) ; avant, chapitres 03/06/07/08 débordaient en haut (−11 à −59 px).

## 2. Bascule mobile
`motion/panneau.ts` : en mobile, le texte du chapitre sortant s'efface en 150 ms avant la bascule ; la copie de départ
des lamelles ne garde que l'aplat, le chiffre et le portrait. Capture en vol 03→04 à ~450 ms : un seul texte (l'entrant)
dans les lamelles, plus de hachage de deux textes.

## 3. Contenu des matières
- Pénal : résumé (qui finissait sur « juger : ») remplacé par une phrase factuelle sur les quatre rubriques publiées ;
  les sous-rubriques sans résumé affichent la situation publiée qui les annonce, ou un lien vers la rubrique du site
  client si cette situation est déjà en tête de page ; résumé recopié d'une FAQ écarté (préfixe normalisé) ; toute phrase
  publiée finissant par « : » se termine par un point.
- Mémos dédoublonnés par titre normalisé (« compétences de la Chambre du Conseil » en double), et retirés d'une
  matière quand ils répètent une question de sa FAQ ; le compteur de `memos/` suit la liste dédoublonnée.
- Situations : la liste de page exclut celle de l'affiche et celles reprises par les sous-rubriques (« Autres
  situations », masquée si vide) ; idem sur l'accueil.
- Phrases > 40 caractères répétées dans `dist/` : **75 → 6** (toutes les pages de matière à 0 ; restent des noms en
  liste, l'adresse et des lignes de parcours).
- `avocats/` : glyphe « Me » au lieu de « 05 ».

## 4. Premier rendez-vous
`rendez-vous/` : liste Lieu (au cabinet, seul mode publié) / Durée / Coût / Visioconférence / Délai, chaque valeur
non publiée écrite « à préciser par le cabinet » ; `Honoraires` (accueil et `honoraires/`) : « Premier rendez-vous :
durée à préciser par le cabinet, coût à préciser par le cabinet. » Aucune valeur inventée.

## Non traité
- JURY-1 n° 2, 7 à 11 (F2/F3 hors liste de la revue) : non repris, hors périmètre de la révision de collection.
- Défaut commun 5 (`public-urbanisme`) : affaire de galerie, relève de la clôture.
- `apercu.png` et `og.jpg` non régénérés : la clôture régénère les aperçus (§ 6 de la revue).
