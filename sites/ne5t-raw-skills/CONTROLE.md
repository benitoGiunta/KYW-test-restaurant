# CONTROLE · ne5t · raw-skills (phase 3, 30/12/2026)

Mesures : scripts Playwright hors dépôt (1440, 1280, 768, 390), captures pleine page relues, axe, `verifier-livraison.mjs`.

| R | Verdict | Preuve |
|---|---|---|
| R1 | tenu | Moellons numérotés, joints et marques « N° » sur les 5 pages (captures). |
| R2 | tenu | Ouvertures différentes (surimpression, linteau, côte à côte, porte + numéro) ; formes propres : mur, assises, quatre pierres, tableau des services. |
| R3 | tenu | 1440 : héros d'accueil plein, h1 à cheval sur la photo ; pas de vide de colonne visible au premier écran. |
| R4 | tenu | h1 accueil 106,6 px à 1440 (94,7 à 1280), 9 mots dont « à Namur » (un de plus que la fourchette 4 à 8). |
| R5 | tenu | Sources 1900 à 2400 px pour les grands emplacements, photos 800 px affichées à 480 px au plus ; une photo de tête différente par page. |
| R6 | tenu | Façade de nuit et bassin au premier écran (bureau et mobile). |
| R7 | sans objet | Photos disponibles. |
| R8 | tenu en partie | Cinzel + Instrument Sans ; aucun texte de contenu sous 15 px ; axe 0 violation sérieuse sur 5 pages. Le nombre de niveaux d'échelle n'a pas été mesuré. |
| R9 | tenu | Fonds nuit, crème, pierre ; accent ambre ; grain ; joints dessinés entre sections. |
| R10 | tenu | Entrée, pose au défilement, « Démonter le mur », transition avec h1 partagé (capturée image par image sur 6 paires, titre plus étiré) ; survols : 0 lien avec moins de 2 propriétés changées (90 liens, pied KYW exclu) ; `html.motion` absent en reduced motion. Réserve : environ 100 ms où l'ancien titre glisse sur le texte qui s'efface. |
| R11 | tenu | Carte courte, une composition ; hauteur mobile 5675 px. |
| R12 | tenu | Prix de donnees.json présents sur la carte ; seul le menu traiteur des fêtes (55 €, commandes closes le 19/12) est masqué. |
| R13 | tenu | Accueil : 3 formules avec prix, 4 plats nommés. |
| R14 | tenu | Services sans heures, « données au moment de réserver ». |
| R15 | tenu | Tableau sur infos seulement, résumé en une ligne au pied. |
| R16 | tenu | Bouton plein « réserver / appeler » ; numéro en très grand une seule fois (infos) ; plan stylisé ; liens externes signalés. L'en-tête et le héros portent la même action. |
| R17 | tenu | 390×844 : marque, image, h1 et CTA dans l'écran ; voile ajouté sous le texte sur la photo. |
| R18 | tenu | h1 des pages intérieures : haut entre 232 et 458 px à 1440×900, bas 598 px sur infos (réserve). |
| R19 | tenu | `verifier-livraison.mjs` : liste complète, polices 44,2 Ko. |
| R20 | tenu | Liste ci-dessous. |
| R21 | tenu | 0 glyphe d'icône dans dist/ (icône SVG `src/fleche.ts`). Pas de capture iPhone 13. |
| R22 | tenu | 390, 768, 1280 puis 390→800→390 : débordement 0 sur les 5 pages. |

## Relecture R20 (1440 et 390)
- Tableau des services : cellules avec marge intérieure, lisibles. Grilles de formules et assises : alignées, sans recouvrement de texte.
- Boutons : lisibles. Ornements au repos : « 17 », « 22 », « 04 » sont les numéros gravés des pierres.
- Corrigé : étiquette « NE5T · n° 46 » sur le plan, gravures du mur peu contrastées, surtitre mobile sur la photo, coupure « : 45 couverts », flèches Unicode, titre étiré pendant la transition.
- Non corrigé : note du pied KYW à 4,36:1 relevée par l'agent captures sur la 404 (paquet partagé, non surchargé) ; en mobile, le mur garde des pierres nues.
