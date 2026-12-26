# Révision final 2 — entreprise-generale-v3-d08 (verdict A_REVISER, note stricte 6.2)

## Arbitrages
- **R5 contre F2 n° 18** (« bouton après la suite ») : R5 veut le CTA sur l'étape d'échange. Le déroulé devient une suite
  verticale reliée par un filet ; le bouton reste sur « Échange », il n'est plus coincé dans une boîte.
- **Cahier contre F2 n° 16** (nommer les repères de l'accueil) : le cahier veut des « + » nommés en aria-label seulement
  et aucune étiquette sur le trait. Règle du rôle : l'état du cahier reste à la place majeure de la signature (héros de
  l'accueil) ; l'état demandé par le critique va ailleurs : la fiche annexe (F1 n° 10) a des repères nommés.
- **Cahier contre F3 n° 22** (titre d'accueil) : h1 et sous-titre exacts dans le cahier, non changés.
- **largeur_max contre F2 n° 13** (vignettes des combles en pleine largeur) : renovation-02 et -05 ont largeur_max 200
  et sont floues ; le cahier interdit de les agrandir. Gardées à leur taille.
- **F2 n° 2 contre F2 n° 15** : le n° 15 demande qu'aucun clic ne fasse défiler ; défilement retiré. Le panneau reste
  sous le dessin : à 1366×768 il s'ouvre sous la flottaison (n° 2 non fait, voir plus bas).

## Corrections
| # | Niv. | Correction | État | Preuve |
| --- | --- | --- | --- | --- |
| 1, 8 | F0 | Colonne « Le projet » des fiches pierre et brique écrasée à 1024 | **fait** : colonne latérale seulement ≥ 1200 px, pistes `minmax(0, auto) minmax(300px, 1fr)` ; dessous, projet sous les photos | mesure.mjs : 900, 1024×768, 1024×1366, 1100, 1180 → projet sous les photos (largeur 848 à 1118), débordement 0 ; 1200 → 300 px, 1280 → 445/458, 1440 → 374/388 ; capture pierre1024 |
| 9 | F1 | Filtre toiture absent | **fait** : chaque chantier porte `data-services` (tous les services de ses photos), filtres dans l'ordre des catégories (Construire, Rénover, Aménager) | filtres : Tous, Construction, Extensions, Rénovation, Toiture, Intérieurs, Extérieurs ; « Toiture » → annexe bois + bâtiment en pierre |
| 10 | F1 | Annexe au trait sans correspondance | **fait** : trois repères nommés sur le dessin (nom du service ≥ 900 px, court dessous), liens vers le service, partie cerclée au survol ou focus | étiquettes : 3, 0 hors du dessin, 0 chevauchement à 1440, 1024 et 390 ; capture annexe |
| 11 | F1 | « Le projet » d'une ligne, travaux = accroche du service | **fait** : table `PROJET` (pages.ts) en trois temps (Au départ, Les travaux, Le résultat), écrite à partir des seuls sujets des photos et du texte du dossier ; un service sans ligne citée montre les ouvrages des photos, plus l'accroche | captures pierre1024 et sdb ; mots : combles 236, sdb 197, pierre 161, brique 212 |
| 12 | F1 | « Bon à savoir » recopié | **fait** : bloc retiré des fiches ; pages service : un conseil distinct par service (visite-sur-place pour toiture), aucun pour extérieur | grep des conseils : 5 textes distincts, 0 sur les fiches |
| 23 | F1 | R6 pages intérieures | **fait** : fiche en sections projet (trois intertitres), travaux, galerie, chantiers liés, appel ; page service avec section « Sur une de nos annexes » | captures |
| 24 | F1 | R8 site cru | **fait en partie** : déroulé en suite reliée (filet, carrés, étape d'échange pleine), plans pleins des trois temps, sections alternées revues sur les pages service (blanc / gris / blanc…) | capture deroule ; aucune nouvelle photo inventée |
| 2 | F2 | Panneau sous la flottaison à 1366×768 | **non fait** : contradiction avec n° 15 (aucun défilement automatique) ; poser le panneau sur la photo couvrirait la terrasse, partie qu'il décrit | — |
| 3 | F2 | Variante de signature des pages service | **fait** : `ClicheTrait seule` (déjà au composant, jamais employé) sur extensions, toiture-façade, extérieur, avec les travaux de la partie et le lien vers l'annexe | service__partie présente sur les 3 pages, débordement 0 à 1440 et 390 |
| 4 | F2 | page-pauvre | **fait en partie** : 16 → 14 WARN, rien d'inventé | controle-revision.json |
| 13 | F2 | Vignettes des combles | **non fait** (arbitrage largeur_max) | — |
| 14 | F2 | « Autres chantiers » à un élément | **fait** : toujours trois chantiers (complétés dans l'ordre du dossier), titre « Autres chantiers » s'ils sont mêlés | sdb : 3 cartes |
| 15 | F2 | Clic sur un repère fait défiler | **fait** : `scrollIntoView` retiré | scrollY 0 → 0 à 1366×768 et 1440×900 |
| 16 | F2 | Repères muets de l'accueil | **non fait** à l'accueil (arbitrage cahier) ; fait sur la fiche | — |
| 17 | F2 | Panneau = catalogue | **fait** : `travaux` propres à chaque partie dans `trait-annexe.ts` (toit plat, bardage bois et panneaux gris, sous-face bois clair ; terrasse en grands carreaux clairs…) | texte du panneau mesuré |
| 18 | F2 | Déroulé en quatre boîtes | **fait** : suite verticale, intertitre à gauche ≥ 900 px ; pas de photo par étape (seule la suite garage est vérifiée photo par photo) | capture deroule |
| 19 | F2 | Photos des héros intérieur, combles, salle de bain | **non fait** (plafond de réponses) | — |
| 20 | F2 | Accueil sans grand visuel après le héros | **non fait** (plafond de réponses) | — |
| 5 | F3 | « récents » | **fait** | grep : 0 « récents » |
| 6, 7, 21, 22 | F3 | Titre, terrasse, largeur_max, 404 | non faits (22 : arbitrage cahier) | — |

## Fin
- Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` : **20 pages, 0 FAIL, 16 WARN** (page-pauvre 14,
  cliche-metier 1, phrases-copiees-accueil 1) → `qa/controle-revision.json`. Le haut de l'accueil n'a pas changé :
  apercu.png gardé.
- Mesures : `<scratchpad>/entreprise-generale-v3-d08-f2/mesure.mjs` (journal `.logs/entreprise-generale-v3-d08-f2-mesure.log`).
