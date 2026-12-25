# Jury final 2 : entreprise-generale-v2-d01 « Numéro direct » (verdict calculé par le workflow)

Verdict recopié tel que calculé, non discuté. Preuves : `jury/final/PREUVES.md`, carte : `jury/final/CRITIQUE.md`.

- **Verdict : A_REVISER**
- Motifs : note stricte 6.1 < 7.2 ; 9 F0/F1 ; 9 F2 design/usabilité > 2
- Note stricte : 6.1 (design 6, usabilité 7, créativité 5, contenu 6)
- Étalon : lecture « proche » (gabarit design 7, créativité 6.5 ; étalon design 7.5, créativité 7)
- Signature sur image fixe : partielle

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Statut calculé « Fermé, ouvre lundi à 8 h » (/devis/, /zone/) supposant les jours fériés fermés et « samedi et dimanche fermé » au pied : donnees.json ne donne que lundi-vendredi 08:00-19:00. Afficher la seule plage connue, sans statut. |
| 2 | F0 | contenu | Accueil, « Atelier et siège » devant l'adresse : aucun atelier dans les données. Écrire « Siège ». |
| 3 | F1 | contenu | « Déjà sorti de nos mains » ouvre sur une arche coffrée sous échafaudage ; photos en cours sans « en cours » ni « gros œuvre » (consignes 5 et 6). |
| 4 | F1 | design | Photos basse résolution agrandies à 1440 (sanitaire-01, -03, renovation-04 à 640 px sur /services/interieur/ et /services/renovation/ ; renovation-02 et -05 à 443 px sur la fiche combles ; transformation-03 à 1376 px sur /services/toiture-facade/). Consigne 8. |
| 5 | F2 | design | Signature partielle : colonne du numéro remplacée par une petite légende sous la grande photo, au ras du bas d'écran. |
| 6 | F3 | design | Accueil 1440x900 : 2e ligne de la légende coupée par le bas de l'écran. |
| 7 | F3 | design | Accueil 1440 : la section avant/après laisse vide le quart droit. |
| 8 | F3 | contenu | Cuisine en chantier (renovation-04) sous les aménagements intérieurs, poste absent des inclus. |
| 9 | F3 | contenu | Fiches courtes (13 WARN page-pauvre) : champs absents des données, déjà demandés au client. |
| 10 | F1 | contenu | Fiches (180 à 230 mots) : ajouter demande, problème, ce qui a été fait, commune, durée, à partir de faits confirmés. |
| 11 | F1 | creativite | Aucun moment propre au métier : faire du passage gros œuvre → fini le geste central, en superposition pilotée par le visiteur, repris dès l'accueil. |
| 12 | F0 | contenu | Légendes numérotées 01, 01, 03… (baie cintrée, terrasses) : numéroter en continu, image de tête comprise. |
| 13 | F1 | design | Accueil 390/360/768 : aucune grande photo au premier écran ; photo pleine largeur sous le titre et le bouton. |
| 14 | F1 | contenu | Entreprise et services : extrait de la Banque-Carrefour (ONSS, statut, capacités) ; une ligne légale au pied, savoir-faire en mots du client. |
| 15 | F2 | usabilite | Filtres de /realisations/ coupés à 390/360 : passer à la ligne. |
| 16 | F2 | design | Images qui ne remplissent pas leur colonne (index 768, salle de bain, combles) : pleine largeur, ratio commun. |
| 17 | F2 | design | Accueil : bande adresse/BCE/e-mail + numéro géant + pied redondants ; devis : adresse et horaires deux fois. |
| 18 | F2 | design | 404 1440/1024 : bande noire sous le pied KYW ; colonne flex, min-height 100dvh. |
| 19 | F2 | contenu | « Déjà sorti de nos mains » s'ouvre sur un coffrage : ouvrir sur un ouvrage fini ou titrer « Sur nos chantiers ». |
| 20 | F2 | contenu | Photos sombres et ternes (cuisine, vasque, combles) : corriger l'exposition, écarter les plus faibles des têtes. |
| 21 | F2 | usabilite | « Détail » gris minuscule ×6, légendes petites : ligne entière cliquable, 16 px (légendes 14 px), gris plus clair. |
| 22 | F2 | design | Légende de la photo de tête coupée et répétant le numéro : borner la photo, retirer le numéro. |
| 23 | F2 | design | /realisations/ à 768 : une colonne de neuf photos ; deux colonnes dès 700 px. |
| 24 | F2 | design | Devis 1440/1024 : colonne gauche vide au défilement ; bloc téléphone collant. |
| 25 | F3 | contenu | « Réalisations en photos : 1 » : retirer le compteur sous 3. |
| 26 | F3 | design | Carte de zone en polygones grossiers : vrais contours, situer Namur. |
| 27 | F3 | design | Filet rouge posé sur une entrée variable : le réserver au survol, focus, entrée courante. |
| 28 | F3 | contenu | « Lun.-ven. 08:00-19:00 » et « 8 h – 19 h » : un seul format. |

## Verdict brut

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.1 < 7.2","9 F0/F1","9 F2 design/usabilité > 2"],"note_stricte":6.1,"notes":{"design":6,"usabilite":7,"creativite":5,"contenu":6},"etalon":{"lecture":"proche","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":7.5,"creativite":7}},"signature_image_fixe":"partielle"}
```
