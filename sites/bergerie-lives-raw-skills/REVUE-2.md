# Revue raw-skills · La Bergerie de Lives · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 10, dont 7 reprises de la passe 1)

Les 9 corrections F1 et F2 annoncées par `REVISION-1.md` tiennent (F2-2 partielle, comme annoncé). Il reste une phrase sans source, à reprendre avant publication.

Lecture en une ligne de l'idée du site : un domaine de pierre (maison d'hôtes, mariages, séminaires) vu à travers les vitres d'une verrière à pignon.

## Scores /10
- **Design : 7.** La travée à meneaux tient sur les 6 pages et la façade du héros est lisible à 1440 ; L'esprit est devenu maigre.
- **Usabilité : 8.** Légendes visibles, « Demander une visite » arrive sur `#visite` avec le titre sous l'en-tête à 390, 768 et 1440.
- **Créativité : 7.** L'objet « verrière » reste propre à ce lieu, jusqu'au plan et à la 404.
- **Contenu : 7.** Les informations du client sont là (week-end privatisé, saison de la piscine, wifi, cuisine, journée à 20 €) ; une phrase de chapeau n'est pas sourcée.
- **Technique : 9.** 42 cas (6 pages × 320 à 1440 px) : 0 erreur console, 0 violation axe, 0 débordement, 87 liens dont 0 mort ; CLS 0, LCP mobile 1,3 à 1,6 s (QA).

## Vérification de la révision 1
| Finding | État | Preuve |
|---|---|---|
| F1-1 légendes | corrigé | bas de la légende = bas de la figure (écart 0) à 320, 360, 390, 768, 900, 1024, 1440 ; visibles sur `rec-1440` |
| F1-2 rive | corrigé | plan : Meuse au-dessus du domaine, sans pointillé, « Plan schématique » (`inf-1440`) |
| F1-3 informations | corrigé | texte rendu : week-end, avril à octobre, sauna extérieur, wifi et télévision, cuisine partagée, 20 €, chambre ou salle, salles et formules, événements privés, citadelle, musées, marché ; conforme à `site-actuel/` |
| F1-4 presse | corrigé | « La DH », « Lisa », « L'Avenir » : 0 occurrence dans le texte |
| F2-1 répétitions | corrigé | une seule liste d'équipements avec faits ; visite de 30 minutes sur l'accueil et Recevoir seulement |
| F2-2 héros éteint | corrigé (partiel) | façade lisible à 1440 ; puits toujours sous le titre ; contraste du h1 mesuré sur la photo, 900 à 1920 : au plus 4,4 % des pixels sous 3:1 |
| F2-3 « Réserver » | corrigé | Recevoir : « Demander une visite » / « Visiter » vers `#visite` ; accueil : visite et chambre séparées |
| F2-4 en-tête | corrigé | 77 px à 768 et 900 ; 104 px au téléphone, rangée des pages masquée après défilement, contenu cliquable dessous |
| F2-5 privatisation | corrigé | « privatisable » : 0 ; privatisation limitée au mariage |

## Findings

### F2 (mineur)
**N1. Situation des chambres sans source** (`src/pages/sejourner.astro:19`, présent dès la passe 1 et non relevé).
- Preuve : « Des chambres soignées, au bord du jardin et de son bassin. » `grep -i 'bassin\|jardin'` sur `dossier.md`, `donnees.json` et `site-actuel/*.txt` : aucune occurrence. La photo 15 montre un bassin au jardin, pas la place des chambres.
- Correction : « Des chambres soignées dans une maison d'hôtes, au domaine. » (formule déjà utilisée sur l'accueil).

### F3 (finitions, non bloquantes)
Nouvelles :
- **N2.** Textes du plan trop petits au téléphone (`infos.astro`, SVG) : « Lives-sur-Meuse » 9 px à 390 et 7,2 px à 320, « La Meuse » 10 et 8 px. L'adresse reste écrite à côté.
- **N3.** L'esprit, sans la presse, tient en peu de chose : « 2017 » en très grand puis « Depuis 2017 » dans la phrase voisine (`esp-1440`).
- **N4.** Au téléphone, une fois la page défilée, les liens de pages demandent de remonter en haut ou d'aller au pied (contrepartie de F2-4).

Reprises de la passe 1 (hors périmètre de la révision, toujours présentes) :
- F3-1 surtitres en capitales, trois cartes égales, ligne du h1 colorée.
- F3-2 JSON-LD `Restaurant` + `BedAndBreakfast` : exigé par R19, arbitrage à rendre.
- F3-3 apostrophe droite dans « MAISON D'HÔTES » (accueil) et le JSON-LD (`donnees.json.baseline`).
- F3-4 colonne « Accueil » (horaires) à côté du lien « Accueil » ; phrase des horaires en double sur Infos.
- F3-5 illustration 404 proche d'un emplacement vide ; bande sombre puis pied sombre sur Séjourner et Infos.
- F3-6 liens nom, téléphone, e-mail, itinéraire hauts de 20 à 21 px ; `og.png` 638 Ko.
- F3-7 troisième photo du mariage : seul « Mr. » est cadré, l'alt annonce aussi « Mrs. ».

## Ce qui est bien (à ne pas casser)
1. La travée à meneaux et pignon, photos nettes et cadrées à toutes les largeurs.
2. La sobriété sur les inconnues : ni tarif de chambre, ni horaire, ni capacité, ni avis.
3. Le socle : ancres qui atterrissent juste, contenu présent sans JS et en mouvement réduit, mention, logo KYW et noindex sur les 6 pages.

## Hypothèses et limites
- Captures de `QA-revue2.md` (accueil, Séjourner) complétées par mes mesures et captures des 6 pages ; la « 404 » du QA est la réponse brute du serveur (sa violation de contraste n'est pas celle du site), la vraie `404.html` a 0 violation.
- Les WARN « pas de robots.txt / sitemap » de l'audit sont faux : les fichiers sont dans `dist/`.
- Build repris de `QA-revue2.md` (code 0), `dist/` postérieur à `src/`. LCP et CLS repris du QA, non remesurés.
- `pnpm-lock.yaml` est modifié et non commité dans l'arbre de travail ; je n'y ai pas touché.
