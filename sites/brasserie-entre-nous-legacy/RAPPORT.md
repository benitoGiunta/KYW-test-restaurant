# Brasserie Entre Nous · variante legacy · 2026-12-01 (QA phase 3)

## QA (captures de l'agent « captures » + corrections)
| Constat | Correction | Vérification |
|---|---|---|
| Console : 404 sur l'accueil (favicon absent) | `<link rel="icon">` SVG en data URI dans `Base.astro` | 0 erreur console, 0 réponse >= 400 (accueil) |
| 12 WARN audit dont `twitter:card` et favicon | `twitter:card` et favicon ajoutés | présents dans `index.html` et `404.html` |
| Cibles < 24 px (itinéraire, tél., courriel, 404) | `.link` en `inline-block`, `min-height: 24px` dans pied, réservation, horaires, 404 | 0 lien < 24 px à 1440 |
| axe 404 : color-contrast `.kyw-footer__note` | Non reproduit : la 404 audité était la page d'erreur du serveur de capture, pas `404.html` ; sur `404.html` axe = 0 violation | capture ciblée 404 |

Non corrigé (hors périmètre ou jugé faux positif) : « lien d'évitement en premier = non » (le premier arrêt est bien « Aller au contenu ») ; WARN « phrase répétée 3x » sur les horaires (donnée réelle) ; pied KYW jamais modifié.
Greps : `noindex` et `kyw-footer` présents dans `index.html` et `404.html`. Build et `pnpm index` passent.

## Non fait dans cette passe (budget QA)
Sweep sloplint `--render`, finish review par sous-agent, entrée de `$LOG`, case à case des 72 points : à faire par un agent suivant (voir ETAT.md).

## Placeholders et faits manquants
- Horaires repris du site d'origine, à confirmer par le restaurant.
- Photos de salle et comptoir : stand-in Wikimedia (Wilfredor CC0, Trougnouf CC BY 4.0), à remplacer par les vraies photos.
- Photo du hero : viande grillée issue de la banque d'images du site actuel.
- Slot `.fill` : « prix à confirmer ». Formulaire : `data-endpoint=""`, rien n'est envoyé (message affiché).

## Demande de matériel
La photo qui améliorerait le plus la page : la salle réelle, en lumière du soir (slot salle, 1600x1000 mini).
