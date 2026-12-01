# Revue awwwards · O’Poké · passe 2
Verdict : PUBLIABLE
Lecture en une ligne de l'idée du site : un site typographique noir et rouge où chaque sauce est une « nappe » de couleur qui se tire au défilement et en transition de page, autour du rond de prix qui respire sur « O’Poké » (idée inchangée depuis la passe 1).

Méthode : `QA-revue2.md` et ses planches sont ABSENTS du dossier du site (aucun fichier de ce nom pour o-poke-awwwards ; seul `QA-revue1.md` existe). Hypothèse : captures de la passe 2 non produites, je les ai donc faites moi-même, ciblées sur les corrections annoncées (serveur port 4793, PID dans `.logs/relecteur2-serve.pid`, arrêté en fin de tâche). Build refait (`q.sh relecteur2-build`, 5 pages, exit 0, `dist/` inchangé dans git). Mesures : axe-core complet sur 5 pages x 1440 et 390 px après défilement complet, console, requêtes en échec, débordement, h1, contentinfo, liens internes, reduced-motion, menu mobile, hover. Captures : `.shots/r2/` (a-propos, reservation, 404, menu mobile). Je n'ai pas relancé LCP/CLS (aucune correction ne touche au chargement) : valeurs de la passe 1 reprises (LCP mobile 1,9 s, CLS 0).

Scores /10
- Design 7,5 : inchangé ; a-propos désormais sobre et propre (capture `d-a-propos.png`), mais pages intérieures toujours nues et photo unique générique.
- Usabilité 8 : commander et appeler à deux clics, menu plein écran OK (4 liens, bouton « Fermer », Échap rend `aria-expanded=false`), 0 débordement sur 10 cas.
- Créativité 8 : nappage, rideau tiré au sort, 404 « Plus une goutte. » intacts.
- Contenu 8 : 0 e-mail non prouvé (grep `opoke.be`, `mailto`, `info@` : 0 dans tout `dist/o-poke/awwwards`) ; gros « 5 sur 5 » remplacé par une ligne sourcée (276 avis, Takeaway.com, Héloïse, 7 août 2026) ; bloc « Espace réservé » discret et marqué ; TVA BE0645706630 présente au dossier.
- Technique 8,5 : axe 0 violation sur 10 cas (5 pages x 2 largeurs, 404 comprise), 0 erreur console, 0 requête en échec, 0 lien mort, 1 h1, 1 contentinfo, `lang="fr"`.

## Vérification des corrections annoncées (REVISION-1.md)
| id | verdict | preuve |
|---|---|---|
| T-1 e-mail (F1) | CONFIRMÉ | grep dist : 0 occurrence `opoke.be`/`mailto`/`info@` ; pied sans e-mail ; `reservation/` : section « Nous joindre » = téléphone + Takeaway.com (`m-reservation.png`) ; JSON-LD sans `email`. |
| A-1 aria-prohibited-attr (F2) | CONFIRMÉ | axe : 0 sur les 10 cas. |
| A-2 scrollable-region-focusable (F2) | CONFIRMÉ | `div.plein__piste` porte `tabindex="0" role="region" aria-label="Image illustrative, à faire défiler"` ; axe mobile accueil : 0. |
| A-3 contentinfo dupliqué (F2) | CONFIRMÉ | `<section class="pied" aria-label>` ; un seul `footer` (kyw-footer) ; axe : 0 ; paquet `kyw-footer` non touché. |
| C-1 a-propos (F2) | CONFIRMÉ | « 5 sur 5 » en ligne de texte avec source, plus de gros chiffre ; placeholder discret (`d-a-propos.png`). |
| 404 (non remesurée par le réviseur) | CONFIRMÉ | axe 0 desktop et mobile, h1 « Plus une goutte. », titre « Page introuvable ». |

Aucune régression : mention « Maquette KYW, certaines données sont illustratives » (5/5 pages), un seul logo `kyw-signature`, `noindex` sur 5/5 pages, liens internes 200, ancres de la carte présentes, reduced-motion : 0 texte caché sur 4 pages.

## Findings restants
Aucun F0, F1 ni F2.

### F3 — finition (non traités, comme annoncé dans REVISION-1)
- **P-1 · Deux-points orphelin** : toujours une espace simple avant « : » (0 espace insécable dans les 5 pages ; 1 à 3 occurrences par page). Visible à 390 px dans `m-reservation.png` : « quelqu’un / : appelez le … ». Correction : U+00A0 dans `reservation.astro`, pied de carte (« Pour commander : »), légendes et crédits du pied.
- **I-1 · Alt de la photo d'accueil** : « Trois bols de poké… maïs, carotte, avocat, poulet… » ; « trois bols » et « carotte » ne figurent pas dans `photos/index.json` (sujet : maïs, poulet, avocat). Correction : alt = sujet de l'index + « image générique de plateforme ».
- **U-1 · URL `/reservation/`** pour une page titrée « Commander et venir » qui dit qu'il n'y a pas de table à réserver. Correction : `/commander/` (liens, sitemap, 404).
- **T-2 · « Poké, en hawaïen, veut dire couper en morceaux »** (titre de la page à propos) : culture générale, absent du dossier ; à marquer ou retirer.
- **H-1 · Survol** : logo d'en-tête (accueil) et boutons « Retour à l'accueil » / « La carte » de la 404 : style calculé identique avant et après survol (mesuré). Ajouter une variation visible.
- **L-1 · 404 : rond du logo rouge sur fond rouge** presque invisible (`d-404html.png`), défaut déjà noté dans ETAT.md. Correction : rond clair sur `body:has(.perdu)`.

## Ce qui est bien (à ne pas casser)
1. Nappage des onze sauces et rideau de transition : signature unique, cohérente avec le sujet.
2. Honnêteté du contenu : plus aucun e-mail inventé, avis sourcé en légende, « pas de table à réserver » dit clairement, prix et horaires exacts.
3. Accessibilité et mobile : axe 0 partout, menu plein écran propre, reduced-motion sans texte caché, 0 débordement.
