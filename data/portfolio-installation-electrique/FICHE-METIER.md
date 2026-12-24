# Fiche métier · Installation électrique (électriciens résidentiels et petits tertiaires)

Cadrage du 23/12/2026. Pas de client de référence (`client: null`). Prospects : lots 24, 25 et 26 du dépôt de
prospection (61 fiches, presque toutes à Namur ; 35 sites avec formulaire, 2 avec réservation, médiane 508 mots ;
défauts dominants : lenteur > 3 s, pas de h1, pas de description Google). Le lot mélange électricité générale,
photovoltaïque, alarmes, télécom, froid et tertiaire ; Trilux et Civadis sont hors métier. Détail : `fiche-metier.json`.

## Cadre belge qui façonne le site

- **RGIE** (Livre 1 depuis le 01/06/2020) : visite de contrôle par un organisme agréé avant mise en usage, schéma
  unifilaire et plan de position, dossier de l'installation remis à l'acheteur.
- **Vente** : contrôle obligatoire ; PV négatif = 18 mois après l'acte pour remettre en ordre et obtenir une visite
  favorable. C'est le déclencheur n° 1 de la rénovation : le site doit expliquer le PV, pas recopier le règlement.
- **TVA 6 %** en rénovation d'un logement privé de 10 ans et plus (SPF Finances) ; 21 % en neuf.
- **Primes Habitation Wallonie** : conformité électrique préalable à toute prime ; dernières demandes le 30/09/2026,
  régime suivant à vérifier. Aucun montant de blog retenu (sources contradictoires).
- **Borne** : réduction d'impôt fédérale close fin août 2024 (à recouper) ; déclaration à ORES, contrôle RGIE.
- **Photovoltaïque** : certification RESCert des installateurs (gérée par BCCA), notification au GRD.
- Secteur : CP 149.01, fonds Volta ; fédérations Eloya, FEE, Nelectra, Techlink.
- Ordres de grandeur (plateformes, illustratifs) : 35 à 65 €/h HTVA, urgence 80 à 120 €/h ; rénovation 50 à
  100 €/m² ; tableau 650 à 3 500 € ; conformité 1 000 à 7 000 € ; borne posée 750 à 3 500 €.

## Segments (gamme · part locale estimée)

| id | Segment | G | Part | Ce que le client cherche |
| --- | --- | --- | --- | --- |
| depannage | Panne, différentiel, prises, tableau | G3 | 22 % | Qu'on décroche, délai réel, prix du déplacement, zone |
| renovation-conformite | Rénovation, mise en conformité après PV | G2 | 28 % | Comprendre le PV, devis poste par poste, visite favorable, TVA 6 % |
| neuf-extension | Maison neuve, extension, avec architecte | G2 | 12 % | Plan de position pièce par pièce, préparation borne, PV, domotique |
| energie | PV, batteries, bornes, PAC, gestion | G2 | 14 % | Raccordement suffisant ?, rentabilité honnête, RESCert, suivi |
| domotique-premium | KNX, Loxone, Niko, Basalte, éclairage | G1 | 6 % | Projets réels finis, conception, démonstration, maintenance |
| securite-reseaux | Alarme, vidéo, accès, réseau | G2 | 10 % | Agrément, matériel nommé, contrat et délai de dépannage |
| tertiaire-pme | Bureaux, commerces, Horeca, communs | G2 | 8 % | Hors heures, références, maintenance, contrôles périodiques |

## Parcours de conversion

- **Essentiels** : **V2** devis qualifiant (PV de contrôle et photo du tableau en pièce jointe, échéance de l'acte,
  délai de réponse, visite technique dite gratuite ou payante) ; **V3** appel d'urgence (numéro visible sans défiler
  sur mobile, plages réelles, zone, frais de déplacement, consignes en attendant) ; **V5** réalisations puis contact
  (commune, année, kWc ou kW, matériel, avant/après du tableau, PV favorable obtenu).
- Secondaires : V1 visite technique ou démonstration ; V6 showroom (domotique) ; V7 contrat de suivi (PV, alarme,
  tertiaire) ; V4 forfait commandable (borne posée, tableau type).

## Contenus d'un gabarit (`site.ts` remplace carte, horaires, réservation)

Obligatoires : services rangés par situation (« Mon PV est négatif », « Je veux une borne », « Plus de courant ») ;
parcours de mise en conformité en étapes ; réalisations filtrables par type ; urgence et appel direct ; zone
d'intervention ; certifications vérifiables (numéro ou lien) ; devis en étapes avec pièces jointes ; FAQ concrète.
Facultatifs : aides (lien officiel et date de vérification), simulateur borne ou PV avec hypothèses affichées, marques
reliées à des projets, méthode de chantier, équipe réelle, avis sourcés, maintenance, showroom, recrutement.
Modèle : `entreprise`, `zone`, `urgence`, `services`, `conformite`, `realisations` (type, kWc, kW, nb_points,
matériel, avant/après, `illustratif`), `certifications`, `marques`, `forfaits`, `aides`, `methode`, `equipe`, `avis`,
`faq`, `maintenance`, `showroom`, `recrutement`, `devis`. Tout champ non prouvé = `null` ou illustratif.

## Clichés à éviter

1. Éclair jaune en logo et en motif ; jaune et noir de chantier, bleu électrique et orange. 2. Banque d'images : électricien casqué au tournevis, mains gantées qui dénudent, ampoule à filament sur fond noir.
3. « Votre électricien à Namur · Devis gratuit · Intervention rapide 7j/7 » sans délai, zone ni plage réels. 4. Grille de 6 icônes au trait (prise, ampoule, panneau, maison connectée, caméra, borne).
5. Compteurs animés « 20 ans · 1 500 clients · 100 % » sans source. 6. Maison connectée générique (tablette à icônes, maison 3D bleue), panneaux de catalogue sous ciel bleu.
7. Carrousel de logos de marques comme seule preuve. 8. « Sécurité, qualité, professionnalisme », « passionné », « solutions sur mesure ».
9. Néon et circuit imprimé (pistes animées, halo, étincelles), thèmes ThemeForest « Electrician ». 10. Page conformité qui recopie le RGIE en jargon sans dire quoi faire du PV.

## Plan de collecte (cible 140, indépendants ≤ 20 %)

- **A · Primés** (~42) : peu d'électriciens primés ; s'étendre aux équipements, à l'énergie et à la recharge.
  Repères vérifiés : Modelec (SOTD 2023), Tubelectric (SOTD 2017), ON Energy (SOTD 2026), Dit is Watt (HM 2025),
  Autarq (HM 2024), Solino (HM 2025), Wunder Power (HM 2025), Ivy Energy (HM 2025) ; puis CSSDA, FWA, Godly,
  SiteInspire, Made in Webflow, Framer, Red Dot communication (Zaptec).
- **B · Haut de gamme** (~35) : intégrateurs certifiés Basalte (db-Electrics, WeKonnekt, Van Beek Elektro, Villa
  Elektra), partenaires Loxone et KNX, installateurs Niko ; Zonneplan, Svea Solar, Otovo, Enpal, 1KOMMA5°, Octopus.
- **C · Voisins** (~35) : appareillage design (Modelec, Basalte, Meljac), éclairage (Delta Light, Modular, Flos),
  recharge et énergie (Zaptec, Easee, Smappee, Tibber, Sonnen), Polestar, bureaux d'études, artisans primés, urgences.
- **D · Indépendants** (≤ 28) : membres Nelectra, Techlink, FEE, Eloya, installateurs RESCert, localisateurs Loxone,
  KNX, Niko ; BE, NL, CH, DK, UK. Filtre strict : identité propre, photos réelles, un composant à retenir.

## Pièges

Trustup, Bobex, Solvari, Habitissimo, Checkatrade, Bark, Callmepower ; Pages d'Or, Infobel ; Wix Explore, Nicepage,
Mobirise, ThemeForest et listes SEO américaines ; Equans, Spie, VINCI Energies (au plus 1) ; Engie, Luminus, ORES
(seulement en C) ; démarcheurs PV ; maquettes Dribbble ou Behance non en ligne ; doublons et hors métier des prospects.
