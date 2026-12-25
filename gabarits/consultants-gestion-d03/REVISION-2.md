# Révision 2 · consultants-gestion-d03 « Jusqu'au bouclage »

Entrée : verdict calculé `JURY-2.md` (A_REVISER, 6,75). Mesures : `scripts/q.sh consultants-gestion-d03r2-mes`
(script Playwright dans le scratchpad, journal `.logs/consultants-gestion-d03r2-mes.log`), contrôle :
`qa/controle-revision.json`.

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F1 | h1 plus grand texte de l'accueil | fait : `.preuves__n` clamp(1.75rem…3.25rem), titre de l'appel final clamp(1.75rem…3.25rem) | h1 64 / autre max 52 (1440) ; 63,7/49,3 (1280) ; 54,5/42,6 (1024) ; 45,2/36 (768) ; 32/28 (390, 360) |
| 2, 11 | F2 | CTA du héros coupé | fait : anneau clamp(300px, 100svh − 490px, 520px), libellés courbes retirés (marge 2,2rem supprimée) | bas du bouton 874/900, 699/720, 752/768, 1002/1024, 826/844, 725/740 |
| 3, 6 | F0/F2 | mot coupé au centre (jalon 7) | fait : coupure permise seulement après « / » (U+200B inséré par le moteur), `overflow-wrap: normal`, corps clamp(1.125rem, 1.6vw, 1.625rem) | sw = cw du centre à 50 et 75 % à 1440/1280/1024/768 ; plus de `overflow-wrap: anywhere` sur le jalon |
| 4, 12 | F3/F2 | libellés courbes illisibles | fait : plus aucun `libelles` (accueil, études de cas, cabinet, proposition) ; centre + numéros | grep `libelles=` dans src/pages : 0 |
| 13 | F2 | jalons répétés en liste | fait (fusion) : la liste quitte la page ; à ≥ 1100 px elle devient la légende du premier écran, Préparation à gauche, Action à droite, le jalon en cours s'allume (puce blanche) avec le scrub. Sous 1100, centre + numéros ; détail sur /expertises/cession/ (lien). Aucun document ni durée par jalon : données absentes (déjà dans a-demander-au-client). | capture `accueil-1440-pin50` : légende « 6 prise de contact » allumée = centre |
| 8 | F1 | anneau vide à 390/360 | fait : sur téléphone l'anneau se ferme à l'arrivée, jalon après jalon (2,7 s, sans épinglage ni défilement requis), puis « Jusqu'au closing ». Choix d'un remplissage à l'arrivée plutôt qu'au défilement : la capture à scroll 0 montrait toujours le premier état (leçon d12). | 9 arcs pleins et « closing » à 4,2 s, 390 et 360 |
| 14 | F2 | note de rédaction, « 9 cas racontés » | fait : « 23 transactions M&A réalisées¹ », note « Classement FUSACQ 2025 : top 20 des banques d'affaires en volume de transactions. Chiffre déclaré par le cabinet. » ; troisième repère = 11 consultants et associés (lien /cabinet/) | HTML de l'accueil |
| 7 | F1 | colonnes décalées à 768 (proposition, contact) | fait : `.duo:has(form)` en haut à 700-899 | haut gauche = haut droite = 134 px (768), 167 px (1440) |
| 18 | F2 | moitié gauche vide (proposition) | fait : à ≥ 900 la colonne s'étire, le bloc « 3 arcs » (progression du formulaire) est collant | top du bloc à 100 px après 1100 px de défilement (1440) |
| 9 | F1 | portrait Bethume plus petit | fait : tous les portraits de /cabinet à 200 px (borne commune : largeur_max des plus petits actifs = 200), ratio 3:4 | 11 × 200×267 à 1440 et 768 ; 11 × 170×227 à 390 |
| 20 | F2 | biographies tronquées | fait : première phrase complète du parcours publié, reste dans « Tout le parcours » | Portrait.astro |
| 10 | F1 | grand anneau vide des 4 services de conseil | fait : pictogramme 3 rem + bloc « Ce que couvre la mission » (énumération du résumé publié, en liste capitalisée ; reformulation sans ajout pour conseil stratégique et évaluation) ; /expertises : pictogramme pour les services ponctuels | capture `_expertises_reporting_1440` |
| 15 | F2 | « Ce que le cabinet met en avant », pages pauvres | fait en partie : bloc atouts générique retiré des fiches, remplacé par la liste propre au service et « Un premier entretien ». Livrables et exemples non publiés : non inventés (déjà demandés au client, point 7 et ligne 35 de a-demander-au-client.md). | controle-revision.json |
| 16 | F2 | neuf cas au même gabarit | fait : grand anneau à libellés remplacé par une fiche (type d'opération lu dans le titre publié, en grand ; client ; secteur ; pictogramme des parties), alternance gauche/droite gardée | capture `_etudes-de-cas_1440` |
| 17 | F2 | deux actions d'entretien en même temps (390) | fait : action d'en-tête masquée tant que le bouton fixe est visible | /cabinet et /etudes-de-cas, y 0/1200/2400 : en-tête masqué, barre visible |
| 19 | F2 | « anneaux »/« arcs » comme noms de services | fait : « Nos autres services », « Cette mission dans nos opérations », « Étape n sur N », « Trois opérations déjà bouclées », « par quel service commencer », /expertises et /etudes-de-cas réécrits ; image gardée sur l'accueil, la 404 et la proposition (« 3 arcs » = progression du formulaire) | grep |
| 21 | F3 | axe des titres de l'accueil | fait : sections de l'accueil alignées à gauche (h1 et anneau restent dans l'axe) | index.astro |
| 22 | F3 | détails Préparation/Action en petit gris | fait : corps courant, couleur du texte, temps en gras | `.rangee__temps` |
| 23 | F3 | « linkedin » | fait : « LinkedIn » (PiedSite) | dist |
| 5 | F3 | WARN page-pauvre / phrases copiées | voir contrôle ; pas de remplissage | |

Mouvement réduit : l'anneau reste fermé (état par défaut), légende sans surbrillance ; capture `accueil-1440-reduit`.

## Fin
- Build OK (`scripts/build-site.mjs gabarits/consultants-gestion-d03`).
- controle-gabarit : **0 FAIL**, 7 WARN (page-pauvre 6, phrases-copiees-accueil 1) → `qa/controle-revision.json`.
  Deux FAIL rencontrés en cours et corrigés : contraste mesuré pendant la transition de fond de la puce de légende
  (transition retirée) ; insécable avant « : » après `<strong>` (/expertises/) et dans les listes « Ce que couvre la
  mission » (passées par `fr()`).
- `apercu.png` recopié (1440×900, haut de l'accueil changé). Serveur 5484 arrêté. Pas commité.
