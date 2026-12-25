# REVISION-2 · entreprise-generale-v2-d11 « Fiche à filets » (24/12/2026)

Verdict traité : `JURY-2.md` (A_REVISER, note stricte 6,45). Ordre suivi : F0, F1, puis F2, puis F3 bon marché.
Preuves : script Playwright maison (`launch` de browser.mjs) sur le port 6340, à 360, 390, 768, 1024 et 1440, sur 10 pages
(accueil, devis, index, trois fiches, deux services, entreprise, zone), plus des captures ciblées en mouvement normal et réduit.
Captures et mesures : `<scratchpad>/entreprise-generale-v2-r2/` (pas dans le dépôt).

## Moment signature (F1 n° 15, étalon « en dessous »)
Nouveau composant `components/Etats.astro` : **le même chantier état par état, côte à côte** (avant, en cours,
finitions, fini). Chaque photo porte un tampon d'état (« État 1 / Avant travaux », « État 2 / En cours », « État 3 / Fini »).
Ces tampons se posent à l'entrée dans l'écran, de gauche à droite (Pose.astro), donc ils changent d'état sous les yeux.
- Accueil : une partie « Transformation d'un bâtiment en pierre, état par état » juste après l'ouverture. Le gabarit
  choisit en données la réalisation qui montre le plus d'états (la grange : avant, isolation, rénovée). Un lien mène à sa fiche.
- Fiches : la comparaison ouvre la fiche à la place de la photo de tête dès qu'il y a au moins deux états (toutes les
  fiches actuelles). La rubrique « États photographiés » disparaît alors, puisque la comparaison la remplace.
- Bureau : 3 colonnes (1 / 1 / 1,45 : la photo finie est la plus large). Téléphone : une colonne, la photo la plus
  aboutie en tête (CSS `order`).
- Preuve : 1440, tampons `position: absolute`, bas du tampon 2 à 5 px au-dessus du bas de l'image (dans l'image), 3/3 posés
  après défilement. En réduit, tout est posé sans animation et l'image est la même qu'en normal.

## F0
| # | Correction | État | Preuve |
|---|---|---|---|
| 11 / 1 | Devis 1024 : colonne de contact hors cadre | fait | Sous 1200 px, la colonne passe sous le formulaire (e-mail, adresse et horaires sur 3 colonnes). À partir de 1200 px : 8/4, `min-width: 0`, le bouton passe à la ligne, `overflow-wrap: anywhere`. scrollWidth = largeur à 360, 390, 768, 1024 et 1440 (avant : 1065 à 1024). |
| 12 / 2 | Nom tronqué « Entrepri… » à 360 | fait | Sous 420 px : boutons resserrés (0,45 em, 14 px), « Menu » à 6ch, nom à 13 px sans ellipse, sur deux lignes. Mesure : `.entete__nom` scrollWidth = clientWidth (117/117 à 360, 140/140 à 390), aucune troncature sur les 10 pages et les 5 largeurs. |

## F1
| # | Correction | État | Preuve |
|---|---|---|---|
| 13 / 7 | Tampon BCE sur la légende ; source lue comme celle de la photo | fait | Le tampon est passé dans le cadre de l'image (slot de `Agrafee`, ancré en bas à gauche, mord le bord en bureau). Mesure : 10 à 11 px entre le bas du tampon et la légende, à 360, 390, 768, 1024 et 1440. « Source : KBO Public Search » est retirée de l'ouverture et rattachée à la rubrique 04 « Numéro d'entreprise » (retirée de la 05). |
| 14 / 4 | Tampon d'état qui flotte loin de la photo | fait | `Agrafee` enveloppe maintenant l'image dans `.agrafee__image` (relatif) avec un slot. La mention d'état et les tampons de comparaison s'y ancrent. Mesure : 0 marque hors du cadre de l'image sur les 10 pages et les 5 largeurs. |
| 15 | Avant/après comme moment signature, aussi sur l'accueil | fait | Voir plus haut. |
| 16 / 8 | Registre : neuf rangées identiques, photo minuscule | fait | Dès 900 px : colonnes `3rem 1fr 1,15fr` (photo sur environ la moitié de la ligne, jusqu'à 720 px). Une fiche sur trois passe en pleine largeur (3, 6, 9 ; photo ≥ 1000 px, 21:9). Capture `1440_realisations_-reg.png`. |

## F2
| # | Correction | État | Preuve |
|---|---|---|---|
| 3 | Signature partielle sur image fixe | fait | (a) Pose.astro : tout ce qui est à l'écran au chargement se pose aussitôt, les coches dans l'ordre de lecture puis les tampons. Mesure : 0 coche vide à l'écran 1,6 s après le chargement, sur toutes les pages et largeurs (avant : des cases vides sous la ligne des 80 %). (b) Tampons à 50 % : la comparaison (3 tampons) est placée juste après l'ouverture. Bas de page : la liste des capacités retirée, les rubriques 03-06 et leurs tampons TVA/ONSS remontent vers la fin. |
| 17 | Services : photo petite, moitié droite vide | fait | `service-tete` : photo et « Compris » côte à côte dès 900 px. La colonne photo vaut min(largeur réelle de la photo, 58 %). La photo d'ouverture est la plus aboutie (finie et nette) parmi celle du service et celles de ses chantiers, sans prendre la photo d'ouverture d'un autre service (`photoService`). Capture `v2-svc.png`. |
| 18 | Ouvrir sur la photo finie ou la plus aboutie | fait | `principale` et `vignette` = `parAboutissement` (nette d'abord, puis fini > finitions > en cours > avant). Garage et piscine : la piscine finie. Maison brique : la façade aux menuiseries posées (neuf-01) au lieu du coffrage. Service extérieur : une photo finie au lieu du perron jonché de feuilles. |
| 19 / 9 | « Pièce 01, 03, 04 » | fait | Pièces numérotées dans l'ordre d'affichage : photo de tête = 01 (fiches sans comparaison), autres pièces à la suite. La comparaison se lit par états (« État 1 sur 3 · Avant travaux »). Mesure : 01, 02, 03, 04 sans trou (salle de bain, maison brique). |
| 20 / 10 | BCE trois fois, TVA et ONSS deux fois ; capacités répétées sur l'accueil | fait | Entreprise : la phrase de détail (qui répétait les numéros et les dates) est remplacée par « Statut actif ». Les tampons disent « Inscrite à la BCE » et « Employeur ONSS » au lieu de répéter les valeurs. La ligne « Depuis le » de la TVA est retirée (le tampon la porte). Accueil : la liste des dix capacités est retirée. Elle reste sur la page entreprise. |
| 21 / 25 | Titre en deux phrases, chapeau qui explique la maquette, mauvaise césure | fait | h1 « Entreprise générale à Malonne » : 2 lignes équilibrées à 360 et à 1440, une seule à 768 (text-wrap: balance déjà actif). Chapeau = la phrase de méthode des données (« Eric Depasse est présent chaque jour sur le chantier : un travail contrôlé et validé étape après étape. »). |
| 22 | « Chantiers liés » : deux descriptions empilées | fait | Une seule légende par carte : le titre, puis le texte de la réalisation, avec commune et année quand elles sont connues (toutes `null` aujourd'hui, donc rien n'est inventé). Pour compenser les mots retirés : une rubrique « 03 Autres services » (noms et résumés réels, liens). Les pages de services restent sous 250 mots (WARN page-pauvre) : les données sont courtes, et la consigne 7 interdit de gonfler. |
| 23 | « En cours » sur des bâtiments achevés ; tampons violets partout | fait | `cleEtat` lit `phase` et le sujet. « …rénovée » donne Fini (grange, longère). Un bâtiment dont seuls les abords restent à faire (« menuiseries posées ; abords en terre ») donne « Finitions ». Teintes : avant = encre secondaire en tirets, chantier (en cours, finitions) = violet, fini = carbone en double filet. Les données disent `en_cours` pour la maison brique : elle n'est pas marquée « Fini ». |
| 24 | Petits gris à chasse fixe | fait | `--t-petit` passe de 14 à 15 px. Sources en Public Sans. Libellés du formulaire en Public Sans 16 px, graisse 600, sans capitales. La chasse fixe reste aux numéros, intitulés de rubrique et en-têtes de feuille. |
| 4 | Fiches et services : vide à droite | fait | Fiches : la comparaison occupe toute la largeur. Services : voir 17. |
| 5 / 28 | « Fermé, ouvre lundi » à cause d'un jour férié non publié | fait | Horaires.astro : si `fermeJoursFeries` est inconnu et que le statut dépend d'un jour férié, le site affiche « Fermé ; prochaine ouverture à confirmer (jour férié) ». Il n'annonce plus de fermeture inventée. La donnée est déjà dans `a-demander-au-client.md`. |

## F3
| # | Correction | État | Pourquoi / preuve |
|---|---|---|---|
| 26 | Fil d'Ariane | fait | Services : niveau « Services » (lien vers la rubrique Services de l'accueil, il n'existe pas de page index des services). Sous 900 px, le fil montre les deux derniers niveaux, page courante comprise (« Réalisations / Transformation… »). |
| 27 | Agrafe lue comme un onglet | fait | Agrafe agrandie (40 × 14 px), franchement à cheval sur le bord haut de l'image. |
| 6 | Pièces jointes au devis | non fait | Le socle retire tout champ fichier (garantie G13) et propose un renvoi e-mail. Changer cela demanderait de toucher au Formulaire du socle. |
| 10 | Page zone longue | non fait | F3 hors budget. Page inchangée (1996 px à 1440). |

## Contrôle
- Build OK. `controle-gabarit` (`qa/controle-revision.json`) : **0 FAIL**, 36 WARN (cliche-metier 20 « devis gratuit », phrase réelle de méthode ; page-pauvre 16), comme avant la révision.
- Hauteur de l'accueil : 7594 px à 360, 7554 px à 1440 (comparaison ajoutée, registre plus grand, liste des capacités retirée).
- `apercu.png` refait (le haut de l'accueil a changé : titre, chapeau, tampon).
