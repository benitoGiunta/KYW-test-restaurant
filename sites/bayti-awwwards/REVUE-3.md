# Revue awwwards · Bayti · passe 3
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : une rue de Namur longée au défilement, du n° 6 (comptoir, le jour, fond clair) au n° 15 (restaurant, le soir, fond noir), sous un fil fixe qui suit le défilement.

Scores /10
- Design 8 : chaque section garde son aplat, le glissement de ton se fait dans le padding sans texte dessus (planches carte 1440 et histoire/réservation 1440 et 390, lues).
- Usabilité 8 : 0 cible < 24 px (5 pages x 2 largeurs), clavier 12 arrêts sur la carte, focus visible, menu mobile présent.
- Créativité 8 : concept tenu, inchangé par la révision.
- Contenu 8 : 0 fait faux, 0 invention, « Horaires : à confirmer » conservé, 0 tiret cadratin, vouvoiement.
- Technique 8 : 0 erreur console, 0 requête en échec, 0 débordement, LCP mobile 1,74 s (carte, CPU x4), CLS 0,005, 60 fps, reduced-motion 0 texte caché.

Preuves : scripts maison `bayti-rev3-*` du scratchpad (arrêts de défilement tous les 35 % de hauteur après 1,9 s de repos, 4 pages x 1440 et 390 ; axe-core 5 pages x 2 largeurs ; planches PIL) ; `shoot.mjs` ciblé sur la carte (report.json). Dist (17:45) postérieur à src (17:40), réutilisé sans rebuild (QA-revue3 : build OK).
Limite : QA-revue3.md est incomplet (crawl interrompu sur `/carte/`, pas de planche, pas de report pour Histoire ni Réservation). Je n'ai pas reproduit le blocage : `shoot.mjs` sur la carte seule se termine en 2 min (lent, sans blocage) ; j'ai capturé moi-même Histoire, Réservation et la carte.

## Vérification des corrections annoncées (REVISION-2)
| id | résultat | preuve |
|---|---|---|
| F1-1 bis | corrigé | mesure maison à chaque 35 % de hauteur après 1,9 s de repos, accueil, carte, Histoire, Réservation x 1440 et 390 : 0 texte sous 4,5:1 (3:1 au-dessus de 24 px), 8 cas sur 8 « OK ». Planches lues : carte (liste grillades, accompagnements, mezzés chauds, pied) et bas de Réservation/Histoire lisibles ; dégradé uniquement dans le padding |
| F2-1 | corrigé | bandeau n° 6 / n° 15 et micro-textes inclus dans la même mesure : 0 sous seuil |
| F0 | aucun | confirmé |

Les points de REVUE-2 (carte y=5670, y=4410, y=1260, accueil y=6930 et 5985, 390 y=5310, Réservation y=945, Histoire y=630) sont couverts par la même grille d'arrêts : 0 écart.

## Findings

### F0, F1, F2
Aucun. 0 erreur console, 0 requête en échec, 0 débordement (sw = fenêtre, 10 cas), 15 liens (internes : 5 pages en 200 ; externes : Barestho, Maps x2, Instagram, Facebook, KYN, tel, mailto conformes au dossier), `noindex`, mention KYW, `kyw-signature`, `lang="fr"`, un `h1` par page sur les 5 pages.

### F3 (finition, non bloquants)
- **F3-1 · Faux positif axe `color-contrast` serious sur `.fil__porte`** (1,23:1, « #ffffff sur #e3e9e1 ») sur Histoire et Réservation à y=0, 1440 et 390 : le fil est en mode de fusion, il se lit sur les planches (crème sur vert en haut d'Histoire, sombre sur clair en haut de Réservation). Axe lit le fond de repli du `body`. Un jury qui lance axe verra 1 « serious » : fixer une couleur de `.fil__porte` indépendante du blend, ou `color` calculée, pour le faire disparaître. Même cause pour `.split-line` du h1 de Réservation à y=bas (hors écran).
- **F3-2 · Réservation répète horaires et adresses** (bloc de page + pied) : WARN `audit.mjs` toujours présent (déjà F3-1 de REVUE-2, non traité, hors périmètre).
- **F3-3 · 11 `jpg` > 300 Ko dans `dist/_astro`** : non servis par Chromium (avif), mais comptés dans le stockage Vercel (REVUE-2 F3-2, non traité).
- **F3-4 · `heading-order` moderate sur `404.html`** (`h3` du pied sans `h2`), inchangé (REVUE-2 F3-3).

## Ce qui est bien (à ne pas casser)
1. Aplat par section + glissement dans le padding : lisibilité tenue sur toute la carte, le concept « du jour au soir » reste visible.
2. Données et textes : prix, deux adresses, horaires « à confirmer », JSON-LD à deux établissements, 404 juste, rien d'inventé.
3. Performance et mouvement : LCP mobile 1,74 s, CLS 0,005, 60 fps, 0 cible tactile < 24 px, reduced-motion sans texte caché.
