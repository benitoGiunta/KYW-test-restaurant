# REVISION-final2 · consultants-gestion-d01 (25/12/2026)

Verdict traité : `JURY-final2.md` (A_REVISER, note stricte 6,75, 21 corrections). Build OK
(`scripts/build-site.mjs gabarits/consultants-gestion-d01`). `controle-gabarit` : **0 FAIL**, 9 WARN (page-pauvre 8,
phrases-copiees-accueil 1), `qa/controle-revision.json` recopié dans `controle.json`. `apercu.png` refait (en-tête et
bouton du héros changés). Preuves : captures ciblées Playwright (scratchpad, non versionnées) à 1440/1024/768/390,
0 erreur console, scrollWidth = largeur d'écran partout.

| # | Niv. | Correction | État | Preuve / pourquoi |
|---|---|---|---|---|
| 5 | F1 | Bande citron décalée sur une ligne sans cas | **fait** | Surlignage posé sur le texte de l'intitulé (`.reg__surligne`, `box-decoration-break: clone`), ligne de texte par ligne de texte ; marque = première ligne retenue **qui s'ouvre** ; ligne sans cas : ni survol citron ni clic. Filtre « cession » : ligne marquée n° 05 (Entreprises Denis, `data-cas`) à 1440, 1024, 768, 390 ; capture : bande calée sur les 3 lignes du titre à 390. |
| 6 | F1 | Notes de base de données sur /expertises/ | **fait** | « pas de ligne à part », « conseil, sans ligne propre » et la phrase explicative supprimées ; colonne « au registre » retirée du tableau Conseil financier (aucune opération), cellule vide pour Transmission familiale. grep dist : 0. |
| 7 | F1 | Cas en communiqués | **fait en partie** | Panneau commun `CasRecit` (registre, fiches, /etudes-de-cas) : Situation, Travail du cabinet, Issue. Travail réécrit sans « est ravi / a eu le plaisir » à partir des seuls faits publiés (`voix.ts → cas`), suivi du déroulé type de l'expertise marqué « non détaillé pour ce dossier ». La difficulté propre à chaque dossier n'est pas publiée : non écrite (charte de véracité), ajoutée à `a-demander-au-client.md`. |
| 8 | F1 | R-Medic sans résumé | **fait** | Issue rédigée depuis le contexte et l'intervention publiés (entrée de Stéphane Masson, soutien de Wallonie Entreprendre, croissance visée) ; 9 résumés sur 9 lignes (mesuré). |
| 9 | F1 | Fiches reporting et voisines sans matière propre | **fait en partie** | Reporting, montage financier, conseil stratégique : section « Ce que couvre la mission » (lignes numérotées, reprises terme à terme du résumé publié, qui quitte le chapeau) ; la section de renvois qui recopiait le résumé du conseil stratégique est retirée de ces pages ; voisines du conseil financier en question seule. Livrables, rythme, déclencheurs, exemple de tableau de bord et questions propres : absents du dossier, non inventés, demandés au client. Les fiches passent sous 300 mots (WARN, aucune sous 150). |
| 1 | F2 | Jargon de la colonne « au registre » | **fait** | Voir 6. |
| 10 | F2 | « 23 » égaré | **fait** | Chiffre aligné sur la première ligne du libellé (écart de 2 px mesuré à 1440, 1024, 768), surligné au trait, 0,95 × h1 (le cahier garde le h1 plus grand : 53/56 px à 1440) ; section remontée vers le registre (padding réduit) ; écart expliqué : « Chiffre de 2025 ; le registre ci-dessus liste les 28 opérations publiées par le cabinet en 2026 » (dates de publication du dossier). |
| 11 | F2 | Idée du registre absente des autres pages | **fait en partie** | Même panneau ouvert partout (CasRecit), lignes numérotées « Ce que couvre la mission » sur les fiches conseil, registre filtré déjà sur les fiches transaction. Associés reliés à leurs lignes : aucune donnée ne relie une personne à une opération, non fait (demandé au client). |
| 12 | F2 | Compteurs de /etudes-de-cas pris pour des filtres | **fait** | Écrits en une phrase dans le chapeau (« 9 opérations racontées : 4 cessions, 1 rachat par la direction, 2 levées de fonds… ») ; plus de ligne d'écritures sur cette page. |
| 13 | F2 | Cas ouvert sur aplat citron à 390 | **fait** | Ouvert, seul le nom du client est surligné ; la phrase d'issue de la ligne se masque et le panneau commun prend le relais avec ses intertitres (capture 390). |
| 14 | F2 | Actions concurrentes | **fait** | Action principale unique « Demander un entretien », citron (héros, fiches, cas, registre) ; « Décrire votre besoin » et « En parler avec un associé » supprimés ; « Demander une proposition » de l'en-tête en contour. |
| 15 | F2 | Portraits en vignettes | **fait** | /cabinet : fiches en grille de 3 colonnes (2 sous 768, 1 sous 600), portraits 260 px (226 à 768), parcours à 40 ch ; accueil : 3 associés en 3 colonnes dès 768, portraits 240 px. |
| 16 | F2 | Mobile surchargé | **fait** | En-tête à 390 : Appeler + Menu (l'action proposition masquée sous 480 px, gardée sur /contact/ ; le tel: reste au haut de l'écran, règle tel-en-tete) ; filtres en une rangée défilante sous 1280 px (1 rang mesuré, scrollWidth document = 390) ; secteur, opération et rôle à 14 px en encre pleine. |
| 17 | F2 | /proposition trop long, liens qui sortent | **fait** | 4 champs facultatifs repliés derrière « Ajouter des précisions » (script de page, socle intact, tout visible sans script) ; colonne des 8 liens retirée. WARN page-pauvre (150 mots pour 200). |
| 2 | F3 | page-pauvre | **non fait** | Pas de matière au dossier (consigne : ne pas remplir). |
| 3 | F3 | Filtres orphelins à 768 / filet à 1024 | **fait** | Rangée unique défilante sous 1280 px (voir 16). |
| 4 | F3 | « Opérations 2026 · 15 opérations » ; phrase d'interface sur la fiche cession | **fait** | Légende « Registre 2026 » ; « 4 des 15 lignes s'ouvrent… » supprimée. |
| 18 | F3 | « Fermer » hors grille | **fait** | Rangée d'en-tête du panneau (titre à gauche, Fermer à droite, même ligne de base). |
| 19 | F3 | Folio f° 07 sans rôle | **fait** | Folio retiré des têtes de pages intérieures (TeteRegistre) ; l'accueil garde f° 01-05. |
| 20 | F3 | « le cas + » / « lire le cas → » | **fait** | Un seul libellé « le cas + ». |
| 21 | F3 | Intitulés copiés de l'accueil | **sans changement** | Accepté par le jury, non étendu (toujours 1 WARN). |

Fichiers : `src/components/CasRecit.astro` (nouveau), `Registre.astro`, `TeteRegistre.astro`, `src/data/voix.ts`
(`cas`, `couvre`), pages accueil, expertises, fiche, études de cas, cabinet, proposition, `styles/registre.css`.
