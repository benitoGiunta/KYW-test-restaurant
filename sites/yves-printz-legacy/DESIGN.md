**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Marque conservée (bleu nuit, bronze, Lato, serif, logo).
- Before : voir AUDIT.md (15 FAIL, 7 REFLEX).
- Keeps : routes (voir plan), contenu vérifié, liens tel, mailto, LinkedIn, conditions générales PDF, champs du formulaire.
- Files : sites/yves-printz-legacy/src (Base, Nav, Pied, Tete, 9 pages, site.ts, tokens/base/page.css).
- Shape : conservée (multipage, photo puis matières, avocat, honoraires). Split Studio du tirage limité à l'ouverture.
- Theme : brand. Tirage `law-firm-namur-lawyer-cab8·8427b6db·2026-12-24·r0`, écarté en entier : Editorial (encre chromatique verte), Vellum (parchemin et blackletter), Grid (bleu et rouge suisses) remplaceraient la marque du cabinet (redesign.md : la marque reste).
- Chrome : barre de nuit avec logo, liens, téléphone ; pied « letter close ».
- Hero : Stage (nom, phrase, deux actions, photo du bureau).
- Signature : le bureau réel (tête sculptée, lampe, plateau de verre) sur fond de nuit.
- Sections : accueil = ouverture, index des matières, avocat, valeurs, honoraires (sans montant), pied.
- Material : 4 photos du client et son logo ; aucune photo de banque.
- Comp : c1 (texte à gauche, photo à droite), voir comp.md.
- Sweep : phase 3.

## Approche
Macrostructure : index de matières multipage. Empreinte `Heading serif | Body Lato | Divider filets | Button plein bronze, coins 4 px | Image photo cadrée | Reveal (phase 2)`.
Test miroir : un voisin n'aurait pas ce bureau ni ce pied en forme de lettre.
Draw 2cf55b, échanges : heures, créneaux et carte à onglets refusés (aucun horaire ni agenda publié, pas de carte) ; nav « banner over retracting bar » remise à la phase 2.

## Tokens (src/styles/tokens.css)
| Rôle | Valeur |
| --- | --- |
| paper / paper-2 | #f7f5f1 / #eeeae3 |
| ink / muted | #0d1e32 / #4d5a6b |
| accent (texte sur clair) | #7d5429 (bronze du client #a0713d assombri pour AA) |
| night / bronze-light | #0d1e32 / #d3a873 |
| display / body | Spectral 600 / Lato 400, 700 ; corps 1.125rem |
| rayon | 4px ; ombres : aucune |

## Composants
Matières : Index sur l'accueil, sections à deux colonnes avec liste de situations (layout.md § 5). Avocat : portrait 640 px au plus, registre daté. Honoraires : tableau des frais, montants avec leurs conditions, jamais sur l'accueil. Contact : formulaire mailto, mise en garde au-dessus du bouton.

## Sur-utilisation
- [x] 1. Audit avec sloplint --before · preuve : .hallmark/before.txt
- [x] 2. Deal avec le journal partagé · preuve : AUDIT.md, .logs/yp-deal.log
- [x] 3. Draw job book · preuve : stamp de page.css (2cf55b)
- [x] 4. Scaffold --brand full · preuve : src/styles/tokens.css
- [x] 5. Stamp et critique en tête · preuve : src/styles/page.css:1
- [x] 6. Deux comps capturées · preuve : .hallmark/comps/planche.png
- [ ] 7. Lecture complète des références (genre editorial, craft, imagery) · raison : plafond de réponses, à faire en phase 2 et 3
- [ ] 8. theme.mjs log dans le journal partagé · raison : phase 3, après le sweep
