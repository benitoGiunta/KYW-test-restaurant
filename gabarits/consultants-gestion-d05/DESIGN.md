# d05 · Trois associés (consultants-gestion, Closing, Namur)

## Concept card
- Idée : les trois associés (David Franeau, Rémy Templier, Maxime Claes) côte à côte, à la même hauteur ; on en choisit un.
- Signature : le portrait choisi s'élargit, les deux autres se resserrent, puis devient l'en-tête de sa page (verbe : élargir).
- Émotion : proximité. Ton C2 (éditorial narratif), vouvoiement. Gamme G1.
- Étalon : juxtapose (retenue, fond clair), matrix (portraits N&B alignés). Ni escalier, ni titre entre images, ni serif, ni crème.

## Système
- Couleurs : fond #FAFAF7, encre #111111, accent #1F6B4F (filet, action), gris #8A8A84 (décor seulement),
  texte discret #55554F (contraste), filet #E2E2DC.
- Typo : Archivo 700-800 axe largeur 125 % (titres, noms), Karla 400-500 (texte). Source Google, woff2 latin local.
- Grille : 12 colonnes bord à bord, marge 2rem ; h1 sur 7 colonnes ; portraits 3 x 4 colonnes sans gouttière.
- Radius 0, pas d'ombre, pas de texture, pas de carte.
- Mouvement M1 : révélations douces (opacité, translation 12 px) ; élargissement en transition CSS 400 ms ; phase 2 :
  view transitions par portrait, chorégraphie tactile à 390. Reduced motion : tout à l'état final.

## Wireframes

Accueil (1440x900 : h1, noms et visages sans défiler)
```
| CLOSING      Accueil Expertises Cas Cabinet Contact      tel  [Demander un entretien] |
| Conseil en cession et finance (7 col)     |  Trois associés, une équipe de onze (5)  |
| d'entreprise à Namur                      |  [Demander un entretien]  sans engagement|
| David Franeau      | Rémy Templier        | Maxime Claes        |
| Associé            | Associé              | Associé             |
| [portrait 3:4 crop]| [portrait]           | [portrait]          |  <- bas d'écran
| Ce que fait le cabinet : Transactions | Conseil financier (2 col) + chiffre FUSACQ     |
| Parcours des trois associés : 3 fiches en colonnes                                     |
| Le reste de l'équipe : 8 vignettes (200 px max)                                        |
| Neuf cas : liste à lignes (client / secteur / opération)                               |
| Invitation : titre, texte, bouton entretien, téléphone                                 |
```
390 : h1 34 px, chapô, bouton, puis trois portraits en colonnes étroites, noms sous les portraits.

/expertises : intro (approche) ; deux colonnes de familles (nom + résumé) ; atouts ; bande basse des trois portraits.
/expertises/[id] : trois colonnes bord à bord : titre + résumé | déroulé (ou question) | cas liés ; sans portrait.
/etudes-de-cas : neuf cas en 3 rangées de 3 colonnes dépliables (la colonne ouverte s'élargit) ; registre des 28.
/cabinet : présentation + fiche ; trois associés bord à bord ; 8 vignettes ; méthode (5 titres) ; atouts ; publications.
/cabinet/[id] : portrait en tête (moitié), nom en grand, rôle ; parcours, certifications ; « Demander un entretien ».
/contact : trois vignettes bord à bord ; formulaire V1 | premier échange, téléphone, bureaux.
/proposition : avertissement ; formulaire V2 | un portrait en marge, méthode, labellisation (Thierry Dehout).
404 : « Page introuvable », lien vers l'équipe, aucun portrait.

## Test de généricité
Ces trois visages et ces trois noms sont ceux des associés réels ; aucun autre cabinet ne peut reprendre la page.

## Consignes de construction et façon de les tenir
1. h1 plus grand texte (3,6vw contre noms 2,8vw ; 34 px contre 16 px à 390), métier et Namur ; téléphone en en-tête.
2. Portraits de consultants[].photo, alt = sujet d'actifs.json ; autres consultants en vignettes de 200 px au plus.
3. Premier entretien : seul « sans engagement » ; aucun honoraire.
4. Chèques-entreprises : phrase sur Thierry Dehout seulement (sa fiche, /proposition).
5. FUSACQ : libellé complet + « chiffre déclaré par le cabinet », sans compteur.
6. Transactions : titre, opération, secteur, rôle seulement si connu ; aucun montant.
7. Aucune citation ; R-Medic sans résultat.
8. Atouts toujours précédés de atouts_intro.
9. Méthode : cinq titres sur /cabinet ; textes d'exemples réécrits, sans durée ni livrable.
10. Adresse Place des Célestines, 19 ; SRL ; interdits.txt exclu.
11. Ni comptabilité ni fiscalité de conseil ; CFA : « niveaux I, II et III du programme CFA ».
12. Formulaires V1 (/contact) et V2 (/proposition) du socle, avertissement de confidentialité, mention RGPD.
13. Logo orange non utilisé (nom en toutes lettres).
14. Aucun cliché ; accroche.titre jamais en titre.
15. Aucun numéro propre aux bureaux qui portent celui de Namur.
16. Pas de route par étude de cas.
17. Seuls trois associés ; aucune spécialité ni transaction attribuée.
18. Pas de parcours inventé ; pas de page pour Bethume, Pirotte, Peters.
19. Portraits : 60 svh au plus, visage entier, bord à bord sur la ligne de base.
20. Aucune promesse de parler à un associé, pas de « vos interlocuteurs ».
