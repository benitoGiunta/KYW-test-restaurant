# REVISION-final2 · entreprise-generale-v3-d01 (verdict JURY-final2 : A_REVISER, note stricte 6,5)

## Arbitrages
- **Combles (index, fiche) contre largeur_max** : les quatre photos du chantier sont floues, de 200 à 300 px permis
  (cahier : « photos nettes seulement », jamais au-delà de `largeur_max`). Une « grande image » au sens du critique
  est impossible sans agrandir la source : la tête reste à 300 px, mais composée en planche compacte collée au texte ;
  à l'index, la carte prend le cadre 3:4 commun en passe-partout (image à 300 px dans le cadre) et ferme la grille.
- **Héros par défaut** (F2, façade ou extension finie) contre la revue de collection : annexe-05 (citée par le critique)
  est l'ouverture de d08, transformation-08 celle de d06, neuf-01 celle de d04. Choix : annexe-02 (annexe en U en brique
  foncée, chantier annexe-brique-foncee, photo propre à d01), service « Extensions » au repos.
- **Numéro du contact** : la consigne du cahier (« numéro jamais plus grand que le h1 ») tranche la correction 8 : titre
  à la taille du h1, numéro à 0,86 em.
- **Formulaire** (F2 usabilité) : composant du socle, aucun envoi serveur dans une maquette ; pas de version maison.

## Corrections
| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 21 | F1 R8 | Site cru | **fait** (par la structure) : compositions cassées refaites (index, fiche combles, carte seule), ombres portées sur les cartes de l'index comme sur les autres cadres, sections service fusionnées (plus de section d'une phrase) | captures index-1440, combles-1440, renovation-1440 |
| 6 / 3 | F1 / F2 | Fiche combles : deux petites images séparées par un vide, vignettes perdues | **fait** : planche tête (300×168, « Ouvrage fini ») puis paire alignée de portraits (2 × 144×256, « En cours de chantier »), colonne collée au texte ; la 4e vue (palier, salle de bain) illustre « Ce qui a été travaillé » ; plus de bande « D'autres vues » | 1440 : tête x 792, paire x 792 et 948, même largeur totale 300 ; 1024 et 390 idem, sw = largeur |
| 7 | F1 | Légende « douche italienne » sous une baignoire | **fait** : légende « Pose et finitions de carrelage » (inclus du service ; le tablier carrelé est à l'image) | direction.ts `legendesCadre` |
| 8 / 2 | F1 / F2 | Accueil 390 sans photo avant « Sur nos chantiers » | **fait** : vignettes 64 px du cahier à gauche de chaque service (prop `vignettes` + grille 64 px / nom) | 390 : 6 vignettes 64×64, la première à y 510 ; noms entiers, sw 390 |
| 9 / 1 | F1 / F2 | Index : grille avant la marge, carte combles écrasée | **fait** : 3 colonnes pleine largeur (1280 px), 9 cartes 411×548, combles en passe-partout et en dernier | mesure : 9 boîtes identiques, x 80 → 1360 |
| 10 | F2 | Héros baignoire faible | **fait** : ouverture sur l'annexe en U (annexe-02), cadrage recentré (`object-position: 36%`) | accueil-1440 : vue active `extensions`, légende « Annexes » |
| 11 | F2 | « Toitures plates » sur une toiture en pente | **fait** : toiture-facade = façade en cours d'isolation (transformation-02, légende « Isolation ») ; photo de corps = bardage bois (direct-2593) | direction.ts |
| 12 | F2 | Sections d'une phrase, « Une question avant de commencer » | **fait** : « Pour préparer » et les questions en une seule section (gris) | renovation-1440 : titres h2 = 5 sections au lieu de 6 |
| 13 | F2 | H1 contact minuscule face au numéro | **fait** | h1 56 px / numéro 48 px (1440) ; 36 / 31 px (390) |
| 14 / 5 | F2 / F3 | Une seule carte sous « Chantiers de ce type » | **fait** : toujours trois cartes (chantiers du service, puis ceux dont les photos relèvent le plus du service) ; titre « Sur nos chantiers » quand la liste est complétée | rénovation : 3 cartes 409×307 |
| 15 | F2 | Bâtiment en pierre : tête répétée à l'étape 3 | **fait** : une étape qui reprend la photo de tête est retirée (séquence 2 étapes : avant, isolation) ; aucune photo finie au dossier | srcs : transformation-03 en tête, séquence 01, 02 |
| 16 | F2 | Équipe : façade bâchée | **fait** : deux ouvriers sur les fondations (garage-piscine-04, visages non reconnaissables, 600 px = largeur_max) ; aucune photo d'Eric Depasse au dossier | equipe 600×338 |
| 17 | F2 | Photos brutes | **fait en partie** : traitement commun léger (contraste 1,04, saturation 1,06) et ombre sur les cartes de l'index ; redresser et rééclairer les fichiers sources n'est pas fait (retouche photo hors rôle) | base.css « Jury final 2 » |
| 18 | F2 | Formulaire qui prépare un e-mail | **non fait** (socle) ; le chapeau du contact dit désormais que le formulaire prépare un e-mail à envoyer depuis sa messagerie, et le téléphone reste en tête | contact.astro |
| 4 | F3 | « nous revenons vers vous » | **fait** : phrase remplacée (aucune suite promise) | contact.astro |
| 19 | F3 | États en petites capitales flottantes | **fait** : bas de casse, gras 600, collés à l'image (gap 0,35 rem) | base.css |
| 20 | F3 | Menu 390 | **fait** : « Appeler le 0479 25 26 16 » (plein) et « Demander un devis » (contour), 358 px de large | menu-390 |

## Contrôle
Rebuild `scripts/build-site.mjs`, élagage, `controle-gabarit` : **20 pages, 0 FAIL, 23 WARN** (page-pauvre 13,
cliche-metier 7, phrases-copiees-accueil 2, image-surdimensionnee 1) → `qa/controle-revision.json`.
Captures ciblées : scratchpad `entreprise-generale-v3-d01-final2/` (1440, 1366×768, 1024, 390 ; menu ouvert).
apercu.png recapturé (haut d'accueil changé).
