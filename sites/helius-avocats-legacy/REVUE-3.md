# Revue legacy · Helius Avocats · passe 3

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 7 F3)

Lecture en une ligne de l'idée du site : un cabinet de droit administratif et immobilier présenté sobrement, qui ouvre sur une porte entrouverte sur sa salle de réunion et range ses six matières avec les avocats concernés.

## Scores /10
- Design : 7. Composition calme et lisible sur les planches des 9 pages ; une seule photo de lieu en tête, logo net.
- Usabilité : 8. Téléphone et adresse au premier écran de 320x640 à 1366x768, aucun recouvrement sur 108 cas, Maj+Tab sans focus masqué.
- Créativité : 5. Une seule signature (la porte), puis des blocs à deux colonnes répétés.
- Contenu : 8. Textes du cabinet, aucun fait inventé ; restent des libellés répétés et deux graphies.
- Technique : 9. 0 violation axe sur 9 pages à 390 et 1440, 0 erreur console, 0 débordement ; LCP mobile QA 772 à 1332 ms, CLS 0.

## Vérification de la correction de REVISION-2
| Annonce | Résultat | Preuve |
|---|---|---|
| F1-1 bouton Menu sur le téléphone et l'adresse | tenue | 9 pages x 12 largeurs (320 à 412, dont 353, 356, 360, 375, 384, 385) : intersections avec Menu et logo, `elementFromPoint` au bout du numéro, `scrollWidth` : 0 écart. En-tête 131 px jusqu'à 384, 105 px ensuite ; captures 320x640 et 360x740 relues |
| Pas d'effet de bord de l'en-tête plus haut | tenue | en-tête collant seulement à partir de 72rem : la hauteur de 131 px ne masque ni ancre ni focus ; Maj+Tab à 1152 et 1280 : 179 arrêts, 0 masqué |
| Texte du premier écran inchangé | tenue | seul `src/styles/page.css` change (seuil 22rem à 24rem) |

## Contrôle métier (ALERTES jugées)
- 7 « titre en question » : questions de FAQ et de vie privée, neutres, adressées à aucune personne en difficulté : permises.
- § 9 « expert » : débours (« frais de justice, d'huissier ou d'expert »), situation de matière et bio : permis. Les « 3% » et « 86% » du grep sont des codes d'URL de l'itinéraire.
- Pied KYW : surcharge à 1.0625rem effective (aucun texte mesuré sous 17 px).
- Liens avocats.be en 200, 0 police tierce, protection des données présente, aucun montant.
- Couples avocat / matière des pages Accueil, Compétences et Notre cabinet conformes à `donnees.json` ; aide juridique attribuée à Eve Ramaekers seule.
- Mentions : SRL, adresse, deux BCE, TVA, téléphone, e-mails, GSM, barreau, Ordre, code, protection des données (mots de la politique du cabinet).
- Mention maquette et `noindex` sur chaque page HTML.

Non rejoués (HTML inchangé depuis la passe 2, sauf le nom de la feuille CSS) : formulaire sans JavaScript, liens internes, sloplint, JSON-LD.

## Findings

### F3 (finition, non bloquants)
1. « aides d'état » au lieu de « aides d'État » : `src/data/site.ts` et `src/pages/notre-cabinet.astro` (graphie reprise du site du cabinet).
2. Alt « Portrait de Eve Ramaekers » (accueil, Notre cabinet) : « Portrait d'Eve Ramaekers ».
3. Accueil et « Avocats concernés » : libellés qui répètent le titre (« Droit communal / Gilles Vandermeeren : droit communal »).
4. Vie privée : énumérations en paragraphes commençant par une minuscule, à baliser en `ul`.
5. Lien « Réalisé par » du pied KYW : 207 x 24 px (cible de 44 px au § 8) ; surcharge possible dans la feuille du site.
6. Ni `rel="canonical"` ni `twitter:card`.
7. En-tête à 390 px : « Namur » passe seul sur une deuxième ligne de l'adresse (`m-01-hero.png`).

### À signaler au cabinet (pas un défaut du site)
- Photo de Contact : pile de dossiers sur le meuble ; vérifiée sur `contact-1200.webp`, aucun nom ni texte lisible.

## Ce qui est bien
- Aucun fait inventé ; fiches, matières et situations fidèles aux sources.
- Formulaire avec mise en garde de confidentialité, sans valeur fictive.
- En-tête qui garde téléphone et adresse à toutes les largeurs testées.

## Preuves
`QA-revue3.md` et ses trois planches ; `.shots-helius-avocats-legacy-revue3/juge/` (six pages hors crawl à 390 et 1440, premiers écrans, planches `pl-d.png`, `pl-m.png`, `pl-p.png`).
