# Revue portfolio · Cabinet d’avocats STUBLA · passe 2 (25/12/2026)

Verdict : A_CORRIGER

Lecture en une ligne de l'idée du site : deux portes, « patrimoine » et « entreprise », séparées par une couture sur laquelle les matières communes passent d'un côté ou de l'autre.

Scores /10 :
- design 7,5 : deux aplats nets (craie, pétrole, soufre), pages intérieures tenues à 390 et 1440 (planches de 7 et 8 pages).
- usabilité 8 : nom, téléphone et adresse au premier écran des 19 pages à 320, 390, 844x390, 1024x700 et 1440 ; consigne de la couture désormais claire.
- créativité 7,5 : signature propre au cabinet, qui fonctionne au clic à 320, 390 et 1440.
- contenu 8 : les 2 F0 et les 3 F1 de la passe 1 sont réglés ; il reste deux conditions abrégées dans les honoraires.
- technique 9 : 0 erreur console, 0 requête en échec, 0 débordement, 0 lien interne ni ancre morte sur 19 pages.

## Corrections annoncées par REVISION-1.md (9 sur 9 présentes dans dist/)

| Finding | Vérification | Résultat |
|---|---|---|
| F0-1 assiette du résultat | phrase comparée aux conditions générales § 6.6 | conforme |
| F0-2 majoration d'urgence | comparée au § 6.3 | présente ; un « notamment » manque (F1-1) |
| F1-1 débours | « Facturés en plus, notamment : » | conforme |
| F1-2 TVA | patrimoine, entreprise, matieres/tva ; ancienne phrase absente | conforme |
| F1-3 libellé Urbain | avocats, restructuration, transmission ; ancien fragment absent | conforme |
| F2-1 consigne de la couture | accueil ; ancienne phrase absente | conforme |
| F2-2 nom avant les coordonnées | capture 390 et 1440 (deux colonnes conservées) | conforme |
| F2-3 résumé Contrôles | deux portes et page matière ; ancienne phrase absente | conforme |
| F2-4 espaces insécables | texte, titres et attributs des 19 pages : 0 espace sécable | conforme |

## Findings

### F0 bloquant
Aucun.

### F1 majeur

**F1-1 · `src/pages/honoraires.astro:17` · définition de l'urgence présentée comme fermée**
- Publié : « majoré en cas de demande d'intervention en urgence (prestations après 19 heures, le week-end ou disponibilité immédiate) ».
- Source § 6.3 : « Une intervention en urgence s'entend **notamment** de tout devoir impliquant des prestations après 19 heures, le week-end ou nécessitant une disponibilité immédiate ». `donnees.json` (`honoraires.taux`) garde aussi « notamment ».
- Le lecteur croit que la majoration ne joue que dans ces trois cas. Même défaut que F1-1 de la passe 1 (débours).
- Correction : « (notamment les prestations après 19 heures, le week-end ou nécessitant une disponibilité immédiate) ».

**F1-2 · `src/pages/honoraires.astro:23` · conditions des provisions abrégées**
- Publié : « … et éventuellement débours ; de nouvelles demandes sont faites lorsque les sommes versées sont épuisées ».
- Source § 6.7 : « (et éventuellement les débours **s'il en fait l'avance**) » et « lorsque les sommes déjà versées sont épuisées **ou viennent à épuisement** ».
- Le cabinet peut demander une provision avant épuisement : le site dit le contraire. Non relevé en passe 1. Classé F1 et non F0 : aucun prix n'est changé, seul le moment de la demande est abrégé.
- Correction : « Provisions à valoir sur les frais et honoraires (et éventuellement les débours, si l'avocat en fait l'avance) ; de nouvelles demandes sont faites lorsque les sommes versées sont épuisées ou viennent à épuisement ; … ». Même complément dans `donnees.json` (`honoraires.provision`).

### F2 mineur
Aucun.

### F3 finition (reportées de la passe 1, hors liste de la révision)
- F3-1 `og.jpg` et photo de `/contact/` : statuette de Thémis au centre et reliures (photo réelle du bureau) ; recadrer au moins l'image OG.
- F3-3 axe `region` (modéré) sur `.coordonnees`, à 1440, sur les pages mesurées.
- F3-4 meta descriptions des matières au-delà de 160 caractères et un titre de 88 (QA-revue2, audit).
- F3-5 `/conferences/` : le second séminaire du 22 avril 2020 (`actualites.txt`) manque toujours.
- F3-6 `/matieres/transmission/` : les chèques-entreprises figurent comme une situation ; écrire la phrase du cabinet.
- F3-7 `/mentions/` : les droits de la personne (accès, rectification, effacement, opposition) ne sont pas repris.
- F3-8 accueil : les blocs sous la couture répètent les deux portes.
- F3-2 (cibles de 43 px au téléphone) : non remesuré.

## Contrôle métier et faux positifs jugés
- ALERTE « préférentiel » : justifiée. `donnees.json` porte les cinq matières préférentielles de l'annuaire pour Fatmir Stubla seul ; aucune n'est affichée pour Florence Urbain. Annuaire consulté en passe 1, pas reconsulté.
- Grep § 9 : « expert agréé », « expert-conseil », « experts-comptables », « succès » sont les mots de la source ; les « % » hors honoraires sont des encodages d'URL.
- Liens `<a>` hors fenêtre à 320, 844 et 1024 : panneau du menu fermé, jamais atteint au Tab.
- QA « lien d'évitement en premier : non » : le premier Tab donne bien « Aller au contenu ».
- QA « no robots.txt, no sitemap » : les deux sont dans `dist/stubla/portfolio/`.
- Formulaire : JS coupé, bouton inactif et URL inchangée après Entrée ; JS actif, bouton activé.
- Tab et Maj+Tab (accueil, honoraires, avocats ; 390 et 1440) : aucun focus masqué. Ancre `#florence-urbain` à 1 px de l'en-tête.
- Photo du bureau avec document en main : texte illisible même agrandi 4 fois.
- Liens externes : non retestés en passe 2.

## Ce qui est bien
1. La couture : consigne claire, mots du cabinet de chaque côté, version téléphone en deux boutons.
2. Page Honoraires : base, complément de résultat et assiette entière dans le même bloc, sans montant inventé.
3. Premier écran complet (nom, adresse, téléphone) à toutes les tailles mesurées.
