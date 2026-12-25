# Revue legacy · THALES Namur (davreux-avocats) · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 2 · F3 : 6)

Lecture en une ligne de l'idée du site : la maison THALES en bandeau bleu nuit et filet or, avec pour le bureau de Namur un index « matière vers avocat ».

## Scores /10
- design 6,5 : sobre et cohérent ; la rangée des portraits de l'accueil est désalignée (`gens-1440.png`).
- usabilité 8 : téléphone et adresse au premier écran de 320 à 1440 px (bas du bloc 62 à 110 px), « Questions traitées » désormais repérables (`summary-390.png`).
- créativité 5 : une seule idée, la surbrillance matière vers avocat (`signature-1440.png`).
- contenu 7,5 : index complet (26 entrées, 32 couples, 0 non prouvé, 0 omis, script), 60 phrases des matières du cabinet tirées des textes source (3 écarts : fautes de la source corrigées, une « expertise reconnue » retirée).
- technique 8,5 : axe 0 violation sur les 12 pages à 390 et 1440, 0 erreur console, 0 réponse >= 400, 23 liens internes en 200, 0 débordement sur 12 pages x 6 largeurs, sloplint `--render` sur 8 URL : 0 FAIL, 1 WARN (28a sur `Gens.astro`, images sous la ligne de flottaison : faux positif).

## Corrections annoncées par REVISION-1.md

| Finding | État | Preuve |
|---|---|---|
| F1-1 index de Namur | vérifié | script sur `dist/` (accueil et /matieres/) contre `donnees.json` |
| F1-2 marqueur des « Questions traitées » | vérifié | « + » fermé, « − » ouvert, hauteur 44 px, 6 blocs |
| F2-1 portrait Leprince | vérifié, avec un effet de bord (F2-a) | 200 px au plus aux 6 largeurs |
| F2-2 accroche | vérifié | phrase de `presentation` ; bouton à 493 px sur 320x640 |
| F2-3 salle associée à Namur | vérifié | luminaires au héros, salle sur /vision/, `og.jpg` typographique |
| F2-4 h1 de /vision/ | vérifié | « pluridisciplinaire » d'un seul tenant à 320, 360, 390, 1024, 1440 |
| F2-5 mise en garde | vérifié | 16 px sous les boutons, 1 occurrence |
| F2-6 portée de « Expropriation » | vérifié | entrée distincte pour Me Leprince |
| F2-7 JSON-LD | vérifié | `LegalService` sur les 12 pages, sans horaires ni note |

## Déontologie : aucun F0
- Grep § 9 : « Expert » = « Expertise immobilière » (liste de thales.be), « 000% » / « 067% » = encodage de l'URL Google Maps. Faux positifs.
- Contrôle métier (relancé) : aucune ALERTE ; la ligne « §9 » est le même faux positif. `https://avocats.be/deontologie` en 200, aucune police tierce.
- Mentions contre le § 7 : 12 éléments cherchés dans le HTML (BCE, 6 e-mails, `tel:`, adresse, lien du code, AVOCATS.BE, barreau), 0 absent.
- Aucun tarif, formulaire, témoignage, chiffre, promesse, « spécialiste », cas client ni note de travail. Pied KYW, mention et noindex sur les 12 pages.
- Liens externes : 16 sur 17 en 200 ; `kyngroup.be` (paquet KYW) non joignable depuis ce conteneur (code 000).

## Findings

### F2
- **F2-a · image · `src/styles/page.css:123`, accueil « Les avocats »** : la correction F2-1 réduit le seul portrait de Me Leprince à 200 px alors que les quatre autres font 237 px à 1440 ; la photo est plus petite, son nom remonte de 37 px (bas d'image 558 contre 595) et la rangée paraît cassée (`.shots-davreux-avocats-legacy-revue2/pages/gens-1440.png`). Attendu : même taille pour les cinq portraits de `.gens` (`max-width: 200px` pour tous), sans agrandir le fichier.
- **F2-b · typographie · `src/pages/avocat/[slug].astro` (h1)** : « Me Jean- / François Davreux » est coupé au trait d'union à toutes les largeurs, y compris 1440 et 1920 (`pages/1440-avocat_jean-francois-davreux_.png`, 2 lignes, boîte 801 px) ; « Me Lionel- / Albert Baum » de même à 390. Attendu : prénom composé insécable (`<span class="nw">Jean-François</span>`), vérifié à 320 px.

### F3
- **F3-a · lisibilité · `informations-juridiques.astro`, liste des avocats** : les liens de prose en `inline-flex` de 44 px écartent les interlignes (« avocat au barreau de / Namur », `pages/mentions-liste-390.png`). Attendu : nom en lien `inline` dans la phrase, cible de 44 px gardée sur l'e-mail seul.
- **F3-b · rédaction** (ex F3-1, non traité) : « transcendent votre activité », « à chaque étape de votre parcours » (`contenu.json`), « Chaque dossier est traité ou supervisé… » repris sur l'accueil et « Le cabinet ».
- **F3-c · français** (ex F3-2) : « Partner » sur les 5 fiches ; « avocat … chargée » sur la fiche Leprince.
- **F3-d · Mentions** (ex F3-3) : « (DAVREUX-AVOCATS-ASSOCIES) » redouble la dénomination ; « Informations légales du bureau de Namur. » n'apporte rien.
- **F3-e · lisibilité** (ex F3-4) : sur /avocats-namur/, les 11 matières de Me Loute restent en un paragraphe à virgules.
- **F3-f · pied KYW** (ex F3-5, paquet partagé) : mention à 12 px, sous les 17 px du § 8 ; à signaler au paquet.

## À signaler au cabinet (pas un défaut du site)
- François Davreux est présenté par thales.be mais absent de l'annuaire AVOCATS.BE : statut à confirmer avant tout envoi.
- « Sylvianne » (site) / « Sylviane » (annuaire).

## Faux positifs de `QA-revue2.md`
- Clavier « stuck » sur l'accueil : 59 tabulations puis retour au `body`, 0 focus masqué, 0 sans contour ; le lien d'évitement est le premier arrêt.
- Survol sans changement : liens-logo et entrée de menu active.
- 404 du dossier `404/` : racine de `dist/`, pas celle du site.

## Ce qui est bien
1. Téléphone et adresse dans le bandeau sur chaque page et à toutes les largeurs ; menu `popover` qui s'ouvre aussi sans JavaScript et se ferme par Échap.
2. Index matière vers avocat complet et sans rattachement inventé, portée de « Expropriation » respectée.
3. Retenue déontologique : ni taux de Bruxelles, ni aide juridique, ni « experts » ; « barreau » absent quand il n'est pas prouvé.
