# Révision finale 2 — entreprise-generale-v3-d04 (26/12/2026)

Verdict recopié dans `JURY-final2.md` (A_REVISER, note stricte 6,35). Contrôle après révision : **0 FAIL, 20 WARN**
(page-pauvre 13, cliche-metier 6, phrases-copiees-accueil 1) — `qa/controle-revision.json`.

## Arbitrages
- **Consigne 1 / premier_ecran (corr. 1)** : le cahier veut la suite du h1 dans un bandeau ivoire, un sous-titre et « Nos services » ; les jurys p1 et p2 ont fait retirer ces redites. Ordre R2 (hiérarchie, redites) > cahier : on garde l'état actuel et on demande l'amendement du cahier (rendu dans `amendements`).
- **En-tête sans nom sur l'accueil (corr. 13)** : la consigne du cahier (nom sur l'enseigne, pas dans l'en-tête) est gardée au premier écran, seule place majeure de la signature ; ailleurs l'état demandé par le critique : la place du nom est réservée (`visibility: hidden`), la navigation ne bouge plus d'une page à l'autre (x = 644 px à 1440 sur l'accueil et le contact), et le nom apparaît dès que le h1 sort de l'écran (aucune transition, code M0).
- **CTA du déroulé (corr. 23)** : R5 impose le CTA sur l'étape de premier échange (`Deroule.astro`, socle) : non appliqué.
- **Photos « à agrandir » (corr. 12, 16, 21)** : les photos des combles sont floues (plafond 360 px) ou à 200 px de `largeur_max` ; on ne dépasse pas le plafond. L'intention (moins d'aplat, plus d'image) est tenue par la composition : deux vues à leur plafond sous un titre réduit à une bande.
- **Fiches plus longues (corr. 15)** : commune, durée, contrainte et solution sont `null` au dossier : rien d'inventé, demande ajoutée à `client/a-demander-au-client.md`.

## Corrections
| # | Correction | État | Preuve |
|---|---|---|---|
| 10, 3 | Puce « Extensions et annexes » coupée à 1024 | fait : grille de 4 colonnes retirée, puces en flex qui passent à la ligne | scrollWidth /realisations/ = 1024 à 1024, 1440 à 1440 |
| 18 | Puces empilées à 390/360 | fait : rangée défilante d'une ligne (50 px), intro raccourcie | première photo à 404 px (390×844) et 427 px (360×740), scrollWidth 390/360 |
| 11 | Pages service sans photo en tête | fait : `Enseigne` reçoit `photo` (titre + chapeau + devis à gauche, photo du métier à droite, bornée au plafond) ; toiture sur transformation-08 (longère à toiture neuve, seule toiture finie du dossier) | 528×400 à 1440, 528×353 à 1366, 357×238 à 390 ; h1 51 px > titres de section ; scrollWidth tenu |
| 12, 2, 26 | Têtes « vitrine » vides (combles, pierre) | fait : pierre ouvre sur transformation-02 en grand (plafond 1300, couverture de la fiche et de sa carte) ; combles : titre en bande, deux vues à 348 px, service lié dans la case restante | bloc pierre 1200×396 (1440) ; combles 2 × 348 px, plus d'aplat vide (capture) |
| 4 | transformation-03 à 587 px | fait : la carte de la grange prend transformation-02 | aucune image transformation-03 sur l'accueil (1280, 1440, 1536) ni sur les services rénovation et toiture |
| 13 | En-tête qui change | fait (voir arbitrages) | nom caché à 0, visible à 1500 px de défilement ; nav à 644 px sur accueil et contact |
| 14, 27 | Étapes grisées sans cadre collant | fait : grisage seulement ≥ 900 px | 390, garage et piscine : 4 étapes en encre rgb(26,23,20) |
| 16 | Galeries centrées en retrait | fait : alignées sur le bord gauche de la colonne | x = 120 px à 1440 (bord de l'enveloppe) ; largeur bornée au plafond (200 px combles) |
| 17 | Déroulé identique sur les six pages | fait : étape « Chantier : <service> » qui nomme les trois premiers travaux du service (inclus réels) | « Chantier : rénovation et transformations », « Chantier : toiture, isolation et façade » |
| 19 | « L'entreprise » : petite photo, liste | fait : photo d'équipe au travail à 600 px (plafond) et texte suivi | capture accueil |
| 20, 6 | Formulaire mailto seulement | fait : bouton « Copier la demande » ajouté après l'envoi (script de Base, socle intact) ; aucun envoi simulé | — |
| 21 | Photos sombres, pas de toiture finie | fait en partie : contraste relevé sur les vues de combles, toiture finie en tête du service toiture ; remplacement demandé au client | capture |
| 22 | Porte d'entrée sans métier | fait : reliée à Rénovation ; fenêtres de toit des combles reliées à Aménagements intérieurs | — |
| 25 | Métiers soulignés en permanence | fait : soulignement au survol/focus, flèche → | capture |
| 7 | Contact sans nom, 404 | fait : enseigne « Entreprise Depasse / Demander un devis » ; 404 « Pas d'enseigne ici » | — |
| 1 | Amender le cahier | non (rôle cahier) : amendement rendu | — |
| 5, 24 | Menu mobile | non : panneau du socle | — |
| 8 | « Extension » sur les cartes | non : type des données du socle | — |
| 9, 15 | page-pauvre | non : 13 WARN (15 avant), matière absente du dossier | — |
| 23 | Devis sous les trois étapes | non : R5 | — |
