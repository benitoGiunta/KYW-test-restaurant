# Révision 1 · Lydie Potelle (legacy)

Liste traitée : F0 et F1, F2 de REVUE-1.md (les F3 R9 à R12 ne sont pas demandés).

| id | décision | changement (fichier) | preuve |
|---|---|---|---|
| R1 | corrigé | « une assistance complète et dévouée » (a-propos.astro) ; note sur `valeurs` (donnees.json) | grep dist « la plus complète » : 0 |
| R2 | corrigé | « Avocate depuis 2020, je suis inscrite au Barreau de Namur-Dinant. » (a-propos.astro) | grep dist ancienne phrase : 0 |
| R3 | corrigé | trois phrases complétées avec les mots de la source ; la négociation RC immeuble garde sa condition « en cas de contentieux » ; « causés involontairement », absent de la source, retiré (site.ts) | grep dist : 0 ; capture assurances |
| R4 | corrigé | « et je négocie en votre nom » retiré ; `a_verifier` | grep dist : 0 |
| R5 | corrigé | « gérer la RC auto, … ou encore l’assurance incendie » (site.ts) ; `a_verifier` | grep dist « types de responsabilité civile » : 0 |
| R6 | corrigé | adresse sous le h1 (Lieu.astro, pages) ; Contact : deux cabinets dans le bloc de titre, h2 « Écrire au cabinet » devant le formulaire, ligne courte en écran bas seulement | adresse de Namur au premier écran à 320x568, 360x740, 390x844, 844x390, 1024x700, 1440x900 sur les 11 pages ; débordement 0 ; Chimay sous le premier écran de Contact à 320x568 et 844x390 |
| R7 | corrigé | téléphone et e-mail du pied chacun sur sa ligne, `min-height: 44px` (Pied.astro, page.css) | hauteurs mesurées 44 px (80 px pour l’e-mail replié à 320) aux six tailles |
| R8 | corrigé | entrée `a_verifier` (donnees.json) | rien sur le site |

Build vert (11 pages), contrôle métier sans ALERTE, sloplint 0 FAIL sur contact, à propos, assurances, FAQ. OG inchangée (le premier écran de l’accueil n’a pas changé de texte). Pas de QA complète.
