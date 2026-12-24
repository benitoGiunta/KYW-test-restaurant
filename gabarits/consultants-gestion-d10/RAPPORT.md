# Rapport de QA, consultants-gestion d10

Concept : le rapport de gestion relu et annoté à l'encre rouge par le conseiller.

## Contrôle (`qa/controle-build.json`, 15 pages, 2026-12-24)

**0 FAIL, 4 WARN.**

| WARN `page-pauvre` | Mots (seuil 300) |
| --- | --- |
| /expertises/conseil-financier-strategique | 263 |
| /expertises/evaluation | 279 |
| /expertises/montage-financier | 261 |
| /expertises/reporting | 219 |

Justification : fiches de conseil sans déroulé ni matière publiée ; le cahier les veut plus courtes, sans remplissage.

## Vérifications à la main

- Captures 1440, 1024, 768, 390, 360 (600, 0 erreur de page) ; planches relues : accueil, cession, cas, contact.
- 768 : accueil, cabinet, proposition sans composition cassée ; aucun débord à 768, 1024 et 1280.
- Formulaires V1 et V2 : envoi vide (messages français) et envoi rempli (succès, sans changement d'URL), 390 px.
- Aucune ligne d'`interdits.txt` dans le build ; lexique de maquette présent dans le seul pied KYW.

## Corrigé en QA

L'entourage de « Premier entretien sans engagement » (/contact) barrait le P et le t : tracé `phrase` ajouté à
`Entoure` (marge et flancs plus larges). Vérifié à 390 et 1440 ; contrôle relancé (0 FAIL). Les captures de
`qa/captures/contact` sont antérieures à cette retouche.

## Leçon structurelle

Un entourage SVG étiré (`preserveAspectRatio="none"`) calé sur un mot coupe les lettres des bouts dès qu'il entoure
une phrase : aucun contrôle ne le voit, le vérifier sur capture à 390 en ×2.
