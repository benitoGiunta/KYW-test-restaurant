# REVISION final3 · consultants-gestion-d11 (25/12/2026)

Verdict appliqué : `JURY-final3.md` (A_REVISER, note stricte 6,5, 26 corrections). Port 5500, preuves dans
`<scratchpad>/consultants-gestion-d11-r3/` (script `mesure.mjs` : 1440, 1024, 390, mouvement normal et réduit).
Fin : rebuild `pnpm build:site gabarits/consultants-gestion-d11`, **controle-gabarit 0 FAIL**, 9 WARN
(`qa/controle-revision.json` : 8 page-pauvre, 1 phrases-copiees-accueil). Le WARN texte-petit-13 a disparu.

## F0 et F1
| # | Correction | État | Preuve |
|---|---|---|---|
| F0 design (+ F2 n° 2) | Mini-frise des cas coupée à 1024 | Fait : la frise compacte devient une liste verticale (1 rem, `hyphens: none`, `word-break: normal`) | 15 libellés, 0 mot coupé, 0 sous 14 px à 1024, 1440 et 390 |
| F1 contenu (n° 1 et 9) | Bouclage et premier contact jamais allumés, vert sans légende | Fait : `data/temps.ts` allume le premier contact (description de `methode[0]`) et le bouclage (`cabinet.approche` : « jusqu'à son bouclage ») pour cession, acquisition, levée de fonds et transmission familiale ; légende visible « En vert, les temps où nous intervenons (n sur 5) » | Omega 11111, SI-HBEL et Houppe 10111 ; fiches cession 11111, acquisition 10111 |
| F1 design (+ F3 n° 4) | Bio de Rémy Templier plus basse | Fait : associés en sous-grille (`grid-template-rows: subgrid`, portrait calé en bas) | haut des trois bios : 2519/2519/2519 à 1440, 2377 ×3 à 1024 |
| F1 créativité | Frise devenue liste ordinaire à 768/390/360 | Fait : rail vertical qui se remplit temps par temps (segment vert par temps vu, transition différée) et pavé final en aplat vert au cinquième temps ; même rail en mouvement réduit | 390 : mode liste, 5/5 vus, segments pleins, dernier temps fond #7bc47f encre #141414 |
| F1 design | Accueil en annuaire | Fait : un dossier composé en grand (Omega Group : au départ, notre rôle, ce qui a suivi, trois colonnes à filet vert ≥ 900), les huit autres clients en une ligne dense, le registre en lien ; équipe réduite aux trois associés et un lien « Les 11 personnes de l'équipe » | captures acc-1440-dossier, acc-390-dossier |

## F2
| Correction | État | Preuve / raison |
|---|---|---|
| /expertises/cession : six cas en entier | Fait : « 6 cas de ce type », un résumé par cas (secteur + rôle) et le lien vers l'étude | cession 386 mots à 390 (684 avant) |
| Études de cas : murs de texte, registre de 28 lignes | Fait : un fait saillant en grand par cas développé (MBO, 30 ans, Une dizaine : mots du contexte ou de la suite de la même référence) ; registre replié après 8 lignes (« Voir les 20 autres opérations ») | 3 saillants, 8 lignes visibles |
| « Deux temps » et « Où cela s'inscrit » redondants | Fait : un seul bloc « Où nous intervenons », vocabulaire de la méthode (Préparation, Mise en œuvre…) ; le texte du déroulé est dans les phrases de la frise | h2 des fiches mesurés |
| Fiches minces (puces du chapeau) | Fait en partie : « Qui s'en charge » (évaluation, montage, conseil, reporting, transmission familiale : la phrase du parcours qui cite le métier, table vérifiée) et l'article du cabinet sur la méthode des multiples (évaluation) et sur les invests régionaux (montage). Livrables, déroulé et FAQ restent `null` au dossier : non inventés, déjà dans `client/a-demander-au-client.md` | évaluation 179 → 250, reporting 178 → 233, transmission familiale 152 → 239 mots |
| Reporting : frise toute éteinte | Fait : `Frise` ne rend plus la frise sans temps concerné, seule la phrase reste | reporting : 0 li de frise |
| Trait vert au-dessus de l'étape active (390) | Fait : sous 900 px et en compact, filet latéral 4 px + fond teinté sur la ligne active, filet haut de 1 px | border-left 4px / top 1px |
| « 23 » répété et mêlé au registre | Fait : une seule phrase (libellé FUSACQ), chiffre aligné en haut du libellé ; le registre est un lien séparé dans le dossier | capture acc-390-dossier |
| Cabinet « Cinq atouts » et Houppe | Fait : PME = ce que le cabinet a accompagné ; Flandre = Jean-Marc Seghers (plus de 10 ans dans un cabinet de cession flamand, marché francophone) + Devea ; valeurs humaines = médiation familiale et planning cédant/successeur (déroulé de la transmission familiale) ; Houppe : rôle réécrit avec les faits du contexte (`roleDe`, `metier.ts`) | grep dist |
| Cabinet à 390 : bios en colonne étroite | Fait : photo et nom côte à côte en tête, bio pleine largeur, parcours replié (`:global` sur la figure du composant enfant), `sizes` ajustés | bio d'un membre 357 px à 390 (≈ 4-5 mots par ligne avant) |
| Petits textes gris | Fait : `--t-petit` 14 → 15 px, `--c-discret` #b9b6ae → #cdcac2 ; plus aucun texte à 12 px (frise compacte) | WARN texte-petit-13 absent du contrôle |

## F3
- Flèche seule au bord (« Montage financier… ») : fait, `::after` en `inline` avec insécable.
- Mouvement réduit : titres des temps en encre, 32 px (h1 82 px) : fait.
- Contact : « Premier entretien sans engagement » retiré quand la phrase le dit déjà ; noms des bureaux en encre : fait.
- 404 : frise des cinq temps + case « ?/5 Étape introuvable » : fait.
- Accueil 1440, chapeau et bouton sans ligne commune avec le titre : non fait (composition du premier écran épinglé, hors coût d'une ligne ; à reprendre si le jury le redemande).
- WARN du contrôle : 8 page-pauvre (fiches 233 à 281 mots, proposition 188), données absentes, non remplies ; phrases-copiees-accueil : le dossier de l'accueil reprend en résumé le cas Omega développé sur /etudes-de-cas/ (choix assumé, c'est le dossier mis en avant).

## Non modifié
Signature épinglée ≥ 1024 (volets, rail, pavé final) inchangée ; `apercu.png` non recopié (haut de l'accueil inchangé à 1440).
