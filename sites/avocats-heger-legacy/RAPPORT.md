# Heger Association · variante legacy · 2026-12-24

## 1. Approche conservée et site d'origine
| | Origine | Legacy |
|---|---|---|
| Forme | multi-pages | multi-pages (14 pages) |
| Hero | image de banque (lac) | index : titre, actions et registre des matières |
| Nav | barre | alignée aux bords, menu `popover` sous 68rem |
| Matières | cartes à photos de banque | registre et pages par matière, situations reprises du site du cabinet |
| Avocats | pages du cabinet | portraits du cabinet, initiales pour deux avocates |
| Animations | site d'origine | aucune apparition : seul l'état change (thème Ink) |

## 2. Axes
Détail des constats : AUDIT.md ; décisions : DESIGN.md et comp.md.

- dropped (routes) : les sous-pages par sous-matière de l'ancien site (détention préventive, successions, divorces, litiges locatifs, etc.) ne sont pas recréées ; chaque sous-matière est reprise en une phrase d'information générale sur la page de sa matière (`notes` dans src/data/site.ts).

## 3. Sloplint (genre editorial, `--render --kept`, 8 routes)
- Before : 449 FAIL, 82 REFLEX. After : 0 FAIL, 0 REFLEX, 4 WARN, 40 WAIVED, 14 NOTE.
- Waivers (raisons en tête de page.css) : 59 (écart avant le pied KYW), 44c, 77, 78 (pages de consultation), 49b (libellés exacts longs).
- WARN écartés : 28a (portrait sous le premier écran de l'accueil), 49 (bouton d'appel de la nav), kept x2 (le site d'origine n'est pas re-rendu).
- Kept : comparaison partielle (« not compared » sur l'ancien site). Dropped et reworded : en-tête de page.css. Pas de compare.html produit.
- Build : passe, 14 pages.

## 4. Reviews
- Hero review (phase 2) et finish review (phase 3) : auto-notation `self`, pas d'outil Agent. Pas de jury.
- Finish review self : fix · 3 findings (pied en second `footer`, colonnes de Le cabinet collées au téléphone, liens et titres intérieurs non justifiés au sloplint) · 3 resolved.

## 5. QA, faits manquants et déontologie
QA : 0 erreur console ; 13 liens internes sans 4xx ; menu fermé par Échap ; envoi vide : focus sur le nom ; axe (6 pages) signalait le double `contentinfo`, corrigé (`section`). La violation de contraste de QA-build.md venait de la 404 brute du serveur de test, pas de `404.html`.

Placeholders : aucun. Sections ou faits absents car non publiés : horaires, barreau actuel de Me van Helleputte, portraits de Me Colot et Me Pierard (initiales), mémos (renvoi au site du cabinet), avocat attitré au pénal.

Grep déontologie § 9 sur `dist/avocats-heger/legacy/` :
- « expertise » : intitulé de matière (« expertise, évaluation ») et « frais d'expertise » : expertise judiciaire, repris du cabinet, conservé.
- « 5 ans » (mentions) : durée de conservation des données tirée de la politique du cabinet, conservé.
- « 4% » : valeur technique dans le code, pas un contenu.

Toutes les pages portent `noindex`, `kyw-footer` et la mention maquette.

## 6. Matériel à demander
Portraits de Me Colot et Me Pierard ; portrait de Me van Helleputte en 520 px ou plus (172 px aujourd'hui, la photo qui améliorerait le plus la page Avocats) ; horaires du secrétariat.

## 7. Leçons
data/usage/avocats-1/lecons-proposees/avocats-heger.md (mode figé).
