# Révision de collection · avocats-d01 « Fardes tirées »

Date : 23/12/2026. Source : `data/portfolio-avocats/REVUE-COLLECTION.md`, § 7 (section d01) et § 9 (défauts communs 1 à 3).
Build final : `scripts/q.sh rev-d01-build2 pnpm build:site gabarits/avocats-d01` → 65 pages, OK. `dist/` non commité.

## F1 · contenu : compteurs de la section valeurs — **fait**

- Avant : quatre fiches à gros chiffre (« 5 avocats », « 43 mémos », « 15 pôles de compétence », « 44 cabinets belges
  Eurojuris » + « 650 cabinets dans le monde » ; les « 30 + » / « 90 + » avaient déjà été retirés par le commit 0074f5486).
- Après (`src/pages/index.astro`) : les quatre fiches sont les quatre valeurs du cabinet tirées de `cabinet.valeurs`
  (Excellence, Exigence, Expertise, Performance), le nom de la valeur en Zodiak à la place du chiffre, un résumé court en
  dessous (cote d'onglet « Cab. 01…04 », même système de fardes et de couleurs de classeurs). « 15 pôles de compétence »
  figure dans le texte de la fiche Expertise, sans « + » et pas en vedette (lu dans `donnees.json` par regex). Eurojuris :
  « Membre fondateur du réseau Eurojuris. » dans le paragraphe du cabinet, sans aucun nombre (44, 27, 650 retirés).
  Le résumé d'Excellence n'est pas le texte intégral, qui répète mot pour mot la présentation affichée juste à côté.
  La mention « outils en ligne… RGPD » quitte le paragraphe « Au quotidien » (elle est maintenant dans la fiche Performance).
- Preuves :
  - `grep -o 'fiche__n…' dist/…/index.html` → Excellence, Exigence, Expertise, Performance ;
  - `grep -rlE "30 ans|90 ann|44 cabinets|650 cabinets|27 villes|(15|30|44|90) ?\+" dist/gabarits/avocats-d01` → 0 fichier ;
  - captures `cab-1440.png` et `cab-390.png` (scratchpad `rev-d01/`) : quatre fardes lisibles, aucun chiffre en vedette.
- Mesures (Playwright, mouvement réduit sauf 390 après) : `scrollWidth - innerWidth` = 0 à 360, 390, 1024, 1440 ; aucun
  nom de valeur ne déborde de sa fiche (« Performance » débordait à 360 : taille ramenée à 1,1 rem sous 380 px).
  Hauteur de page à 390 : 6795 → 6562 px (baisse, pas de hausse). Colonnes de la section à 1440 : texte 342 px,
  fichier 545 → 436 px ; fiches 172/142/172/142 px (décalage des paires conservé).

## Défauts communs qui concernent d01

| Défaut | État | Preuve |
|---|---|---|
| 1 · « plus de 30 ans / 90 années » | absent (retiré au commit 0074f5486, revérifié) | grep `30 ans|90 ann` sur le dist → 0 |
| 2 · « Droit Pénal Finacier » | corrigé (même commit) | grep sensible à la casse `Finacier` → 0 ; reste seulement le lien vers l'URL réelle du site client (`/droit-penal-finacier/`), non affiché |
| 3 · durée / coût / visio du premier rendez-vous | conforme | aucune « visioconférence » ; seule mention : « Premier rendez-vous au cabinet. » (`modes` = cabinet), durée et coût null non affichés |
| 6 · aperçu périmé | non fait ici | régénération de `apercu.png` confiée à la clôture (§ 6) ; le hero n'a pas changé |

Les défauts 4 et 5 ne demandent aucune action sur un gabarit.
