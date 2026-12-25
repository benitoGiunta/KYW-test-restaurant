# REVISION-final3 · consultants-gestion-d01 (25/12/2026)

Verdict appliqué : `JURY-final3.md` (A_REVISER, note stricte 7, étalon en dessous). Preuves : script Playwright
ciblé (scratchpad `consultants-gestion-d01r3/verif.mjs`, `v2.mjs`), grep dans `dist/`, `controle-gabarit`.
Build OK. **controle-gabarit : 0 FAIL, 10 WARN** (`qa/controle-revision.json`, recopié dans `controle.json`).
`apercu.png` refait (l'en-tête de l'accueil a changé). 0 erreur console et 0 débordement (scrollWidth = largeur)
sur toutes les pages mesurées (360, 390, 768, 1024, 1440).

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 | Déroulé type « non détaillé pour ce dossier » dans les panneaux de cas | fait : paragraphe retiré de `CasRecit.astro` ; à la place, au plus un lien « Le déroulé d'une mission de cession » vers la fiche, seulement si le registre range l'opération sous cette expertise (pas pour Solidfog, rapprochement) et pas sur la fiche elle-même | `grep "non détaillé" dist/` : 0 |
| 2 | F0 | « Chiffre de 2025 ; le registre ci-dessus liste… » | fait : phrase supprimée, reste « Source : FUSACQ 2025 » | grep : 0 |
| 3 | F1 | Portrait de Jean-Marc Seghers (200 px) affiché à 260 px | fait : `Photo.astro` pose `--lmax` (largeur servie) ; les vignettes de /cabinet et de l'accueil sont plafonnées à `min(260/240px, --lmax)` | mesure : 200 px à 1440, 1024 et 768, 120 px à 390 ; aucune vignette plus large que son srcset |
| 4 | F2 | « Registre 2026 », « Les 28 opérations 2026 » | arbitré pour la consigne du cahier (aucune année : `annee` est la date de collecte, voir leçons) : « Registre des opérations », « Les 28 opérations du registre », description de l'accueil sans année. « Classement FUSACQ 2025 » garde sa période (source) | grep « 2026 » dans dist (hors pied) : 0 |
| 5 | F3 | Proposition absente du menu sous 480 px | fait : le menu mobile porte « Demander un entretien » puis « Demander une proposition écrite » | menu 390 : les deux liens présents |
| 6 | F3 | « a mené la cession » (Fidusud, Denis) | fait : « a accompagné » (`voix.ts`) | grep : 0 |
| 7 | F3 | Folios f° 06.1 / 06.2 sur /expertises | fait : retirés | grep : 0 |
| 8 | F3 | 9 WARN | voir fin : 10 WARN (page-pauvre 8, phrases-copiees-accueil 2) | |
| 9 | F1 | Note de production dans chaque dossier | fait (= n° 1) | |
| 10 | F1 | Fiches reporting, conseil stratégique, montage maigres | fait en partie : la section « Quand le cabinet intervient » (une ligne par mission : l'étape publiée où ce travail entre en jeu + les dossiers racontés de cette mission, en liens) s'affiche aussi sur ces trois fiches, avant les expertises voisines. Livrables, situation déclenchante propre et cas propre : absents du dossier (`livrables` vides, aucune référence classée sous ces expertises) → non inventés, ajoutés à `client/a-demander-au-client.md`. Fusion en une page à ancres non faite (structure de collection et liens entrants) | mots : montage 211 → 295, conseil stratégique 208 → 283, reporting 189 → 236 |
| 11 | F2 | Accueil : temps fort du chiffre, rythme, issue des cas | fait : f° 01 en bande encre pleine largeur (tokens sombres du système), 23 en chartreuse, libellé à l'encre claire ; le h1 reste le plus grand texte (consigne) ; la liste des 9 cas montre l'issue (première phrase, coupée à 170 signes) au lieu du secteur | capture 1440 |
| 12 | F2 | Filtres coupés sans indice (768, 390, 360) | fait : la rangée défilante garde son défilement, avec un fondu et un chevron « › » au bord droit tant qu'un type reste hors champ (classe `est-fin` au défilement) | 768/390/360 : chevron opacité 1 au repos, 0 une fois au bout |
| 13 | F2 | Corps du tableau petit et gris au bureau | fait (≥ 860 px) : lignes à 16 px, en-têtes, opération, secteur et rôle à l'encre pleine | 1440 : 16 px, rgb(21,21,21) |
| 14 | F2 | Lignes ouvrables peu signalées, jaune au repos | fait : « + » contre le numéro, « ouvrir le cas » collé à l'intitulé, survol/focus en gris + taquet sur toute la ligne ; au repos la première ligne ouvrable porte un trait de surligneur sous l'intitulé (signature du cahier gardée, plus d'aplat) ; le citron plein reste à la ligne ouverte | capture 1440, ligne ouverte |
| 15 | F2 | Libellés de secteur divergents | fait : /etudes-de-cas affiche le secteur du registre (ligne et signalétique) ; un seul libellé par opération | |
| 16 | F2 | « Acquisition » deux fois (évaluation) | fait : une ligne par mission, la première étape qui nomme ce travail | évaluation : Cession, Acquisition, Levée de fonds |
| 17 | F2 | Deux appels concurrents | fait : l'en-tête porte « Demander un entretien » (court « Entretien »), la proposition écrite devient un lien secondaire (menu, /contact) | |
| 18 | F3 | Filet isolé sous « voir les 28 » | fait : le filet tracé de la section f° 01 est retiré (la bande sombre marque la section) | capture 1440 |
| 19 | F3 | /expertises : « 15 opérations » cassé, tableaux non alignés | fait en partie : folios retirés, « 15 opérations » insécable ; tableaux non réalignés (la colonne registre du Conseil financier a été retirée à la demande du jury précédent) | |
| 20 | F3 | Premier dossier ouvert d'office à 390 | fait : ouvert seulement à partir de 1024 px (script ; sans script, tous fermés) | ouverts : 1 à 1440, 0 à 390 |
| 21 | F3 | Bio de Rémy Templier, « reconnue pour » | fait : phrases entières jusqu'à ~160 signes pour chaque bio ; titre « Ce que nous apportons », la phrase du cabinet gardée en note au-dessus des atouts (consigne DESIGN : « atouts toujours sous atouts_intro ») | |
| 22 | F3 | Colonne droite vide de /proposition | non fait (F3, plus d'une ligne) | |

## WARN restants
- page-pauvre 8 : six fiches d'expertise entre 236 et 295 mots et /proposition (150) ; pas de matière au dossier.
- phrases-copiees-accueil 2 : /expertises/cession/ (intitulés du registre, voulu par le cahier) et /etudes-de-cas/
  (l'issue de chaque cas, demandée sur la liste de l'accueil par le jury, est aussi la ligne fermée de la page des cas).
