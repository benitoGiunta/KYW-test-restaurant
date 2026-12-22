# ANTISLOP : Le Lodge Wépion, legacy (copie `le-lodge-wepion-as-legacy`)

antislop active : during (consigne R&D de la session mère, appliquée à une copie existante).
Skills : anti-slop v4.1.4 (commit 39f240b), frontend-design (anthropics/skills, commit c82f95b), avoid-ai-writing-fr 1.0.0 (commit 1dac06d).
Direction : `DESIGN.md` (refonte fidèle du site d'origine). Dial ENERGY 1 / RHYTHM 2 / MOTION 1.

## Mesure Impeccable 4.13.20 (3 pages)
| | total | slop | quality | top |
|---|---|---|---|---|
| avant | 11 | 3 | 8 | low-contrast 3, cramped-padding 3, cream-palette 3, hard-offset-shadow 2 |
| après | 0 | 0 | 0 | aucun |

## Changements
1. Papier désaturé (`oklch(94% 0.03 80)` vers `oklch(96% 0.004 85)`), papier 2 et 3 et filets atténués : le trio crème + serif + brique ne lit plus comme le défaut.
2. Ombre dure `10px 10px 0` retirée des plaques (hero, encart Erpent) : le double filet encre + or suffit à faire plaque.
3. Bug de contraste réel corrigé : au survol, les boutons du menu mobile passaient en papier sur papier 3 (1,3:1) ; texte encre désormais.
4. Textes secondaires sur brun (bande tea-room, pied) : un papier chaud dédié au lieu de mélanges qui viraient au gris après désaturation.
5. Barre de navigation : retrait vertical de 4 px.

## Avoid AI Writing (FR), mode détection puis réécriture
Problèmes trouvés : aucun P0 ni P1. Le texte est court, factuel et sourcé (adresses, dates, produits cités, horaires historiques). Flags P2 examinés et gardés : « Réservez votre table » (CTA précis), « Carte de saison, une table = une addition » (mention reprise de la carte du client).
Version réécrite : 0 texte modifié.
Second passage : aucun mot Tier 1, aucune transition en tête, aucun tiret cadratin. Résultat : aucun problème supplémentaire.

## frontend-design (liste des clichés)
- Crème + serif contrasté + accent brique : crème retirée ; Yeseva One et brique gardés (titres et bouton du site d'origine, la variante legacy doit rester reconnaissable).
- Eyebrows en capitales, mot isolé en italique, « A · B · C », 01/02/03, flèches : absents.
- Mouvement : une entrée (plaque et photo), révélations sobres ; rien en boucle.

## Delivery Gate (rapport complet)
### Bloc 1, Hard Gate
- R-02 PASS : 0 « — ». R-03 PASS : débordement 0 px à 390 px et 1 440 px, menu burger 44 px.
- R-17 PASS : seuls prix et dates sourcés. R-18 PASS : aucun avis. R-23 PASS : logo et photos du client. R-24 PASS : ancres de la one-page existantes, liens internes 200.
- R-25 PASS : Impeccable 0 contraste ; survol du menu mobile corrigé (encre sur papier 3).
- R-26 PASS : onglets de la carte (`role="tablist"`), burger, Barestho, tel:, mailto:, plans. R-27 N/A. R-28 N/A.
- R-32 PASS : 20 tabulations, 20 focus visibles. R-33 PASS. R-34 N/A.
- R-35 PASS : build, accueil desktop et mobile, 0 erreur console, liens 200, focus clavier ; onglets et burger vérifiés par lecture de `components/Carte.astro` et `components/Nav.astro`.
- R-36 PASS. R-37 PASS. R-38 PASS : horaires d'Erpent marqués « à demander par téléphone ».
- R-39 PASS : `cursor: pointer` sur boutons et onglets, `lang="fr"`, un h1, landmarks, mouvement réduit respecté.
- R-40 PASS : photo de héros `fetchpriority="high"`, images dimensionnées.

### Bloc 2, Purpose-Gate
- R-01 PASS. R-04 PASS. R-06 PASS : polices du site d'origine, raison écrite. R-07 PASS. R-08 PASS. R-09 PASS. R-10 PASS. R-12 PASS : ombre dure retirée. R-13 PASS. R-14 PASS : rangées, pas de cartes. R-19 PASS : une entrée, dial MOTION 1 tenu. R-22 PASS.

### Bloc 3, Liveliness
- Dials déclarés et tenus (RHYTHM 2 : one-page cohérente avec ruptures : poster, encarts, bande sombre). Point focal : la plaque sur la façade de nuit. Un accent : brique. Motif : la plaque à double filet. Design Read : oui.

### Bloc 4, Craftsmanship & Quality Locks
- C-1 à C-5 PASS. R-05 PASS. R-11 PASS : rayons nuls, pilules pour les boutons seulement. R-15 PASS. R-16 PASS. R-20 PASS : plaque de fermeture et index des produits locaux propres au Lodge. R-21 PASS : thème clair fixé par le site d'origine. R-29 PASS. R-30 PASS. R-31 PASS.

**Verdict : PASS.**
