# Revue legacy · Julien Buy, avocat fiscaliste · passe 2

Verdict : A_CORRIGER (0 F0, 0 F1, 1 F2, 8 F3)

Lecture en une ligne de l'idée du site : la carte de visite éditoriale d'un fiscaliste qui publie et enseigne : son visage, un cartouche sur la photo, puis des listes réglées.

Scores /10 (auto-notation) :
- Design 7 : hero net, rangées soulignées en accent, système typographique tenu ; pages intérieures au même gabarit, Publications n'occupe que la moitié gauche à 1440 (d-publications).
- Usabilité 8 : GSM et fixe distingués, appel et rendez-vous au premier écran mobile, formulaire qui prépare l'e-mail et dit que rien n'est envoyé.
- Créativité 5 : un seul geste (le cartouche), le reste est attendu.
- Contenu 8 : faits conformes au dossier ; une phrase d'honoraires trop raccourcie sur l'accueil.
- Technique 9 : 0 erreur console, 0 requête en échec et 0 débordement sur 10 pages à 320, 390 et 1440 ; 20 liens externes d'articles et de référence en HTTP 200 ; CLS mobile (CPU x4, réseau lent, 2 passes) 0,004 accueil, 0,047 À propos, 0 Contact ; LCP 0,74 à 0,86 s.

## Vérification des corrections annoncées (REVISION-1)

| id | résultat | preuve |
|---|---|---|
| R1 | vérifié | `entretien-800.webp` = photo source 05 (personne de dos, visage non reconnaissable) ; alt « face à une personne vue de dos » |
| R2 | vérifié | bandeau GSM, Téléphone, E-mail, Horaire ; adresse retirée (home d-02, m-01) |
| R3 | vérifié | plus aucun « Dossiers de consultance. » seul ; phrase bail et actionnaires réécrite (voir S2 pour « roulage ») |
| R4 | vérifié | titres des rangées-liens soulignés au repos (home m-03) |
| R5 | vérifié | `telephone-*.webp` présent sur l'accueil et Contact seulement |
| R6 | vérifié | aucune requête vers fonts.googleapis ; CLS À propos 0,047 en 2 passes (seuil 0,05) |
| R7 | vérifié | lien `https://avocats.be/deontologie`, HTTP 200 |
| R8 | vérifié | JSON-LD LegalService (données du dossier) et og:image sur les 10 pages |
| R9 | vérifié | 17 titres liés, 17 réponses 200, slugs concordants avec les titres |

Autres contrôles : grep déontologie § 9 sur `dist/` sans occurrence réelle (seules des correspondances CSS et d'URL) ; mise en garde au-dessus du bouton ; `mailto:` prérempli, `data-endpoint` vide ; mention KYW, logo, noindex, un seul h1 par page ; menu refermé par Échap ; dates des 17 articles conformes à `site-actuel/textes/news.txt`. Non relancés : build (QA-revue2 : exit 0), sloplint (REVISION-1 : 0 FAIL, 0 WARN sur 3 pages).

## Findings

### F2

1. **S1 · F2 · T-faux (imprécision) et précaution déontologie § 2.7** · `src/pages/index.astro:48` (bloc Honoraires de l'accueil).
   Preuve : « La première réunion [...] coûte 125 € HTVA. Une convention d'honoraires précède toute prestation. » La source (`site-actuel/textes/honoraires.txt`) dit : « Si à l'issue de la première réunion, nous décidons de traiter ensemble votre dossier, une convention d'honoraires [...] vous sera envoyée avant toute prestation. » Accolée au prix, la phrase laisse croire qu'une convention précède aussi la première réunion payante. Le prix y figure aussi sans son objet ni les frais (tarif presque isolé).
   Correction : « La première réunion, d'une heure maximum, sert à examiner votre situation et à donner les premiers conseils : 125 € HTVA. Si le dossier est ensuite pris en charge, une convention d'honoraires vous est envoyée avant toute prestation. Frais et débours comptés séparément. » Reprendre la condition dans le chapeau de `honoraires.astro:7`.

### F3

2. **S2 · F3 · design / texte** · Matières. « Fiscalité des droits d'auteurs » est un titre seul, colonne droite vide à 1440 (d-matieres-preferentielles). La phrase « bail commercial et conflits entre actionnaires » omet le roulage, que le titre et la liste contiennent (la source : « Des problèmes de bail, de roulage, etc. ») ; la liste répète « Droit du bail » et « Bail commercial ».
3. **S3 · F3 · contenu** · Actualités. 3 articles du site actuel (13/07/2023 deux fois, « Délai de réclamation d'un an » du 29/03/2023) ne sont pas repris et la page ne dit pas qu'il s'agit d'une sélection. Le lien « Articles sur avocat-buy.be » colle au dernier filet (d-news).
4. **S4 · F3 (ex-R11)** · `404.html` : « Accueil » reste marqué comme page courante (d-404).
5. **S5 · F3 (ex-R12)** · Contact : le placeholder « 081 00 00 00 » est toujours là.
6. **S6 · F3 (ex-R13)** · « droits d'auteurs » (Matières) contre « Droits d'auteur » (Actualités) ; guillemets anglais sur les références 2020 et 2019 de Publications ; point final absent sur quelques références.
7. **S7 · F3 (ex-R10, R14)** · axe `landmark-no-duplicate-contentinfo` (moderate) sur les 10 pages ; lien « code de déontologie » qui écarte les lignes à 390 (mentions-legales).
8. **S8 · F3 · accessibilité** · Contact : les 5 libellés du formulaire sont à 16 px (déontologie § 8 : corps d'au moins 17 px).
9. **S9 · F3 · SEO** · aucune balise `twitter:card` ni `canonical` dans `dist/`.

## Ce qui est bien

1. Aucun fait inventé : honoraires détaillés, parcours, publications, coordonnées suivent le dossier ; Mentions avec BCE, TVA, Ordre.
2. Le hero et le bandeau : vraie photo, deux numéros nommés, rendez-vous immédiat.
3. Performance et robustesse : polices auto-hébergées, aucun débordement, formulaire honnête.
