# Révision final 3 · entreprise-generale-v2-d15

Entrée : JURY-final3.md (verdict calculé A_REVISER, stricte 6,5) et jury/final2/CRITIQUE.md. Build OK (21 pages).
**controle-gabarit : 0 FAIL, 17 WARN** (page-pauvre 15, cliche-metier 2 ; `qa/controle-revision.json`).
Preuves : `qa/revision-final3/` (accueil 1440, 1024, 390 ; service intérieur 1440).

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 1, 11 | F1/F0 | Niveaux de coupe faux (mot-clé) | fait | `niveauPhoto` lit une table vérifiée photo par photo (`NIVEAUX_PHOTO`, coupe.ts) ; sans entrée, pas de préfixe (avant travaux). Grep dans dist/ : combles « À l'intérieur · Sous-pente… », terrasses « Aux abords · Allée latérale… », salle de bain « À l'intérieur · Salle de bain sous toiture… », annexe brique « Sous le parement · Gros œuvre… élévation en blocs » puis « En façade · Annexe en U… », maison brique « En façade » partout. |
| 2, 3, 13 | F1/F2 | Titre qui couvre l'arche (390, 768-1440) | fait | Plus de cartouche ni de voile sur la photo : ≥ 1024 titre dans une colonne de terre à gauche, photo entière en 4:3 à droite ; < 1024 titre au-dessus, photo entière dessous. Mesure : titre [160-625] / photo [625-1404] à 1440 ; titre bas 395 = photo haut 395 à 390 ; scrollWidth = largeur. Arche entière à l'œil aux trois tailles. |
| 4, 14 | F1/F2 | Photos des services et de la fiche combles dictées par le fichier | en partie | Services ≥ 1024 : deux gabarits d'image (paysage 4:3 ≤ 600 px, portrait 3:4 ≤ 340 px, bornés par largeur_max via `--lm`), titre du poste agrandi dans l'autre colonne, côté alterné. Fiche combles non reprise : les deux portraits ont largeur_max 200, ils ne peuvent pas grandir (photo plus grande demandée). |
| 5, 19 | F2 | Carte de /zone/ schématique | non fait | Aucun contour au dossier ; dessiner des provinces serait inventer une géographie. À reprendre en liste composée par la passe suivante. |
| 6 | F2 | « de la fouille aux finitions » sans fouille | fait | Titre « Quatre chantiers, photo par photo ». |
| 7 | F2 | /services/extensions/ au-delà des données | fait | Remplacé par des faits du dossier : chantiers photographiés (blocs, bardage), « devis gratuit, clair et détaillé », présence quotidienne d'Eric Depasse, deux ouvriers qualifiés et un apprenti (equipe). |
| 8 | F3 | Pièces jointes au devis | non fait | F3, pas une ligne (formulaire du socle). |
| 9 | F3 | Index en une colonne | non fait | F3, recomposition de page. |
| 10 | F3 | Commune, année, durée | non fait | Données `null` : ajoutées à `client/a-demander-au-client.md`. |
| 12 | F1 | « En cours » sous Garage et piscine | fait | `statutPhoto` écrit « pendant les travaux » (état de la photo). |
| 15 | F1 | « Du gros œuvre aux finitions » sur l'index | fait | Titre exact « Chantier par chantier » (pas de tri par avancement : un chantier fini et en travaux à la fois n'a pas de rang unique). |
| 16 | F1 | Jauge de l'accueil illisible | non fait | Refonte de la signature en vraie coupe (matières, libellés ≥ 12 px, fond par strate) : plafond de réponses atteint ; priorité de la passe suivante. |
| 17 | F2 | « Pendant les travaux, puis fini » après la photo finie, en double | fait | Le titre au sol décrit les photos qui suivent la photo maîtresse : une seule phase → son nom, sans intertitre répété (garage, terrasses, combles : « Pendant les travaux ») ; plusieurs → « Étape par étape » et un intertitre par phase. |
| 18 | F2 | Jauge-sommaire hors concept | en partie | Rail retiré de l'index (il ne listait que des noms). Devis, entreprise, zone, services toiture-façade : non repris. |
| 20 | F2 | Pages courtes, fiches sans demande/difficulté/résultat, valeurs génériques | en partie | /entreprise/ : « Comment nous travaillons », chaque engagement porte la pratique de la méthode du client (échange, devis gratuit et détaillé, présence quotidienne) ; « La passion du métier » retirée. Fiches : demande, difficulté, résultat absents du dossier → à demander, rien n'est inventé. |
| 21 | F2 | « Les fondations » en petite vignette | en partie | Seule photo des fondations : 800 px, largeur_max 600 ; la pleine largeur l'agrandirait au-delà de la consigne. Strate recomposée en deux colonnes (titre agrandi, photo éclaircie calée en bas à droite) ; photo plus grande demandée au client. |
| 22 | F3 | Vignette de la grange plus étroite | fait | Les quatre vues de la vitrine prennent la plus petite largeur permise (même format). |
| 23 | F3 | En-tête 390 | non fait | F3. |
| 24 | F3 | Titre de la 404 | non fait | F3. |

Bilan : 11 faites, 5 en partie, 8 non faites. apercu.png recopié (haut de l'accueil changé). Non commité.
