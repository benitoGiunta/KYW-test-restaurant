# Revue legacy · Yvon Brion · passe 2

Verdict : **PUBLIABLE** (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 12)

Idée du site : un registre sobre et gris où les dix matières tiennent dans un tableau, avec le téléphone toujours à portée.

## Scores /10

- Design : 6. Pages famille et divorce recomposées (paragraphe en tête, conduite du dossier dessous) ; aplats gris partout.
- Usabilité : 8. Téléphone au premier écran, libellés distincts par destination, champs clairs, erreurs par champ.
- Créativité : 5. Le registre des matières reste la seule signature.
- Contenu : 7. Aucun fait inventé ; les répétitions entre pages ont disparu (« La conduite de votre dossier » sur 2 pages).
- Technique : 8. 0 erreur console, 0 requête externe ou en échec, 0 lien interne mort, 0 débordement de 320 à 1440 px.

## Corrections de REVISION-1.md, vérifiées

| id | état | preuve |
|---|---|---|
| F1-1 | corrigé | texte du DOM : accueil réduit à une phrase sourcée sur l'avocat ; « Compétences » sans les paragraphes famille et divorce ; conduite du dossier sur famille et divorce seulement |
| F2-1 | corrigé | « Envoyer un e-mail » (`mailto:`) et « Ouvrir le formulaire » (`/contact/`) ; 0 « Écrire au cabinet » dans `dist/` |
| F2-2 | corrigé | 0 requête externe sur 10 pages × 5 largeurs ; Hanken Grotesk, Newsreader et IBM Plex Mono chargées |
| F2-3 | corrigé | PDF du code : 200, `application/pdf`, 1,2 Mo (voir N1 pour le point) |
| F2-4 | corrigé | « les juges de la famille » (captures de la page famille) |
| F2-5 | corrigé | un seul `footer` de page (voir N2) |
| F2-6 | corrigé | captures 1440 et 390 des pages famille et divorce |
| F2-7 | corrigé | champ `oklch(0.98 0.006 245)`, bordure `oklch(0.38 …)` |
| F2-8 | corrigé | `og:*` et `canonical` sur 10 pages, `og.jpg` 200, JSON-LD `LegalService` (adresse, téléphone, e-mail conformes au dossier) |

## Contrôles

- Build : exit 0, 10 pages (QA-revue2.md) ; `dist/` à jour.
- Grep déontologie § 9 : deux occurrences (`3%`, `63%`, URL de l'itinéraire), aucune vraie. Aucun avis, chiffre, promesse, comparaison, « spécialiste », tarif ni cas client.
- Formulaire : mise en garde exacte au-dessus du bouton, erreurs par champ, « Rien n'a été envoyé », 0 requête à l'envoi.
- `noindex`, mention maquette et logo KYW présents ; `h1` unique, `lang="fr"`, lien d'évitement ; menu mobile s'ouvre.
- axe (390 et 1440, 10 pages) : aucune violation grave ni critique.
- La violation de contraste et la cible de 20 px signalées pour la « 404 » dans QA-revue2.md concernent la 404 racine (`dist/404.html`), servie par `serve.mjs`, et non celle du site.
- sloplint par URL (9 pages) : plus de FAIL 26a ni 48 ; restent 4 FAIL 58 (N4).

## Findings (F3 seulement)

- **N1** · `src/pages/deontologie.astro:29` : à 320 et 390 px, le point final passe seul à la ligne sous le lien du PDF (lien en `inline-block`, `min-height: 44px`). Correction : lien en `inline` dans ce paragraphe, ou retirer le point.
- **N2** · `.pied` devenu `div` : axe `region` (modéré) sur les 10 pages à 1440. Correction : l'inclure dans un repère (par exemple `<nav aria-label="Pied de page">` autour des liens).
- **N3** · 404 : `h1` et paragraphe collés (captures 1440 et 390 de `404.html`). Correction : la marge des autres têtes de page.
- **N4** · sloplint 58 : 97 à 164 mots sur un écran (famille, divorce, Votre avocat, déontologie). Texte du cabinet ; rien à retirer sans perte.
- **N5** · `twitter:card` absent (audit, 9 pages).
- **F3-1** · « Également traitée » répété sept fois dans le registre.
- **F3-2** · Libellés à 14 px à 390 (15 éléments sur l'accueil et « Compétences »).
- **F3-3** · Le menu mobile ouvert masque le téléphone et ne propose pas d'appeler.
- **F3-4** · « Plan d'accès » ne montre aucun plan.
- **F3-5** · Texte client à polir (« diplôme de Docteur … au terme d'études en droit », « Tribunal de la Famille et de la jeunesse »).
- **F3-6** · Phrase sur la correspondance avocat-client : reprise du cabinet, à lui faire confirmer.
- **F3-8** · Avant mise en ligne réelle : adresse (BCE contre site actuel) et licence de la photo à confirmer.

## Ce qui est bien

1. Le registre des dix matières, lisible à 390 px.
2. La discipline sur les faits.
3. Le téléphone au premier écran et le formulaire qui ne prétend pas avoir envoyé.
