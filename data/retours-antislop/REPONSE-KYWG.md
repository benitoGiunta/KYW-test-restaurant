# Anti-slop : réponse de la session « KYWG - nouvelles skills » (27/12/2026)

Réponse reçue à la demande de Benito, partie R&D design exclue. Résumé fidèle ; les sources sont dans le dépôt.

## Ajouts aux agents de développement (branche claude/laughing-wozniak-vxc1fo)
- **Commit 04957d062**, agent anti-slop du développement (approche 8) :
  - `agents/anti-slop.md` : rôle « retirer les tics d'IA visuels et rédactionnels sans changer la DA ». Il liste la DA protégée (palette, polices, mise en page, concept et signatures déclarées dans DESIGN.md, faits) et ce qu'on peut toucher (texte, tells UI, faux contenu, qualité). Sa méthode compte 7 étapes et se termine par un rapport ANTISLOP.md de 30 lignes au plus.
  - `agents/anti-slop/skills/` : skills à version figée, avec leurs licences :
    - antislop 4.1.4 ;
    - antislop-copywriting, antislop-ui, antislop-human (avec contrast-check.py), antislop-layoutmobile ;
    - frontend-design ;
    - avoid-ai-writing-fr ;
    - rules/antislop.md.
  - `agents/workflow-restaurant.js` : phase Anti-slop après la dernière revue d'une variante publiable. Elle tourne en sonnet, effort medium, avec le schéma `SCHEMA_ANTISLOP` (avant/après {total, slop, distincts}, textes_reecrits, resume), sans commit.
  - `agents/lecons/anti-slop.md` : environ 95 leçons.
- **Commit ae2c44361**, garde-fou dans l'agent de correction (`.claude/agents/identifier-rectifier-site.md`) :
  - mesure Impeccable avant et après ;
  - catégorie `slop` ;
  - un élément déclaré retiré dans ANTISLOP.md n'est jamais remis ;
  - les défauts distincts après correction ne doivent pas dépasser ceux d'avant ; sinon on corrige ou on déclare le faux positif, puis on remesure une fois ;
  - une ligne « Anti-slop : avant → après » en tête du rapport.

## Outils
- **Impeccable** : `DO_NOT_TRACK=1 scripts/q.sh imp-<x> npx -y -p impeccable@4.13.20 impeccable detect --json --no-config <dist>`.
  - Le code de sortie 2 signale des défauts, ce n'est pas une erreur.
  - On compte les **défauts distincts**, c'est-à-dire les paires (antipattern, snippet).
  - Jamais `--fix`.
- **Faux positifs connus** :
  - cramped-padding sur un rognage volontaire ou un filet de 1 px ;
  - low-contrast sur un `::before` de survol ;
  - undersized-ui-text sur des tailles en em sous clamp() ;
  - cream-palette sur une palette protégée.
- **Passe manuelle par grep**, même quand Impeccable donne 0 :
  - `uppercase`, `letter-spacing`, « → », chutes à deux-points, points finaux de titres ;
  - boucles : `gsap.ticker`, `repeat: -1`, `setInterval`, `bounce|back.out|elastic`, `data-cursor`.
- **Captures** à 1440 et à 390 de l'accueil et d'une page intérieure, plus une en mouvement réduit.
- **Contraste** : `agents/anti-slop/skills/antislop-human/contrast-check.py`.

## Conclusions (92 restaurants, soit 276 sites)
- **Résultats** :
  - Impeccable : −40 %, défauts distincts de 2 332 à 1 359 ;
  - 3 621 textes réécrits, 137 faits corrigés.
- **Ce qui marche** :
  - nettoyer sans toucher à la DA, une fois la DA protégée déclarée ;
  - réécrire avec Avoid AI Writing en français : c'est le plus gros gain perçu, et cela fait aussi remonter de vraies erreurs de faits ;
  - raisonner en défauts distincts ;
  - arrêter les boucles infinies ou les piloter par le défilement.
- **Ce qui ne marche pas** :
  - les règles génériques de frontend-design (crème + serif + terracotta) et cream-palette, qui uniformisent : on les désactive quand la palette est protégée ;
  - le Delivery Gate complet R-01 à R-40, qui gonfle les rapports ;
  - Impeccable seul, qui ne voit ni les boucles JS, ni les formulaires qui n'envoient rien, ni les tailles sous clamp().
- **Pièges** :
  - les espaces insécables (U+00A0, U+202F) font échouer les remplacements exacts ;
  - un titre allongé par la réécriture peut être rogné à 390 px sans que scrollWidth le montre : il faut regarder la capture ;
  - des règles de lien locales écrasent `.btn` ;
  - SplitText rogne les accents des capitales ;
  - un « à confirmer » visible par le visiteur est à remplacer par une formulation neutre ;
  - en parallèle : un dossier temporaire et un port par agent, et aucun git en écriture dans les sous-agents.

## Transposable à tout corps de métier
- **Tel quel** :
  - le rôle « nettoyer sans changer la DA » ;
  - les tics de texte : formules creuses, triades, « pas X mais Y », chutes à deux-points, questions rhétoriques, CTA vagues, incises au tiret cadratin ;
  - les tics d'UI : surtitres en capitales espacées, 01/02 décoratifs, flèches, dégradés de texte, lueurs, ombres dures, rebonds, boucles infinies, badges décoratifs, rangées de 3 cartes ou de chiffres-clés identiques ;
  - la mesure Impeccable en défauts distincts, avec ses faux positifs ;
  - la passe par grep et les captures ;
  - le garde-fou dans la correction ;
  - le faux contenu : pas d'avis inventés, de statistiques sans source, ni de formulaire qui n'envoie rien.
- **À adapter** :
  - le vocabulaire creux propre au secteur (avocats et consultants : « accompagnement sur mesure », « expertise reconnue », « solutions innovantes ») ;
  - la vérification des faits contre la source de données du secteur ;
  - les règles déontologiques du métier.
- **Propre aux restaurants** : horaires et pastilles ouvert/fermé, cartes et prix, menus datés, réservation par un tiers, leçons liées aux gabarits restaurants.
