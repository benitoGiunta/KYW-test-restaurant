Anti-slop : avant 10/2 → après 10/2 (Impeccable 4.13.20)

**Bloquant : `src/` ne reproduit pas le `dist/` commité. Ne pas rebuilder ce site avant d'avoir récupéré les sources.** Les corrections des revues 1 et 2 (REVISION-1.md, REVISION-2.md) et la passe anti-slop (ANTISLOP.md) sont dans `dist/` mais absentes de `src/`. Un build des sources commitées les annule (constaté le 30/12/2026, puis `dist/` restauré par `git checkout`). Les corrections ci-dessous sont donc écrites à la main dans `dist/`, et reportées dans `src/` quand la ligne concernée y existe.

| id | catégorie | décision | changement | preuve |
|---|---|---|---|---|
| RS-01 | contenu | corrige | chapeau de l'accueil : « se sert à la carte, en menu 4 services ou au lunch » (`dist/` seul, la phrase n'existe pas dans `src/`) | `.shots-a4-apres-royal-snail-raw-skills/planche.png` (supprimée après contrôle) |
| RS-02 | contenu | corrige | la table : sabayon et dame blanche en deux phrases (`dist/` et `src/`) | idem |
| RS-03 | fonctionnel | corrige | infos : `aria-hidden` sur les 7 lunettes de jour (`dist/` et `Lunette.astro`) | 7 remplacements dans `dist/…/infos/index.html` |
| RS-04 | disposition | corrige | la table : espace insécable dans « 12 € » (`dist/` et `src/`) | planche recapturée, desktop |
| V-01 | contenu | a_verifier | horaires gardés (Visit Namur, Explore Meuse) ; Michelin indique 12 h – 15 h et 18 h 30 – 22 h | donnees.json, manques |
| V-02 | contenu | a_verifier | adresse au n° 23 ; le site actuel affiche aussi le 22, la BCE l'avenue Albert 1er 97 | donnees.json, adresse |
| V-03 | contenu | a_verifier | e-mail info@theroyalsnail.com ; Trouve Ton Resto en donne un autre | donnees.json, manques |

Scan brouillon après correction : 0 libellé. Le build des sources passe, mais son résultat n'a pas été gardé (voir ci-dessus).
