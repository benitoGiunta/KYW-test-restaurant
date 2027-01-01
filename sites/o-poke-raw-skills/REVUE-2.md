# Revue raw-skills · O'Poké · passe 2

Verdict : **A_CORRIGER** (0 F0, 1 F1, 1 F2, 7 F3)

Idée du site : le « O » rouge du logo devient le bol (anneaux autour des photos et des formats, roue des sauces), sur une typographie très grasse et une carte à filets.

## Scores /10

- Design : 7. Le hero tient de 861 à 1920 px ; à 768 px le même bol apparaît deux fois.
- Usabilité : 8. Navigation sur une ligne dès 320 px, jours et heures sur l'accueil, aucune cible sous 24 px.
- Créativité : 6. Roue des sauces et anneaux propres au lieu ; les bols restent des recadrages d'une image générique.
- Contenu : 7. 41 lignes de carte conformes (seul écart : l'accord voulu « Nems végétariens ») ; remplissage retiré.
- Technique : 7. CLS 0,000, LCP 0,7 à 1,5 s (CPU x4, réseau ralenti), 0 erreur, 0 lien mort ; horaires JSON-LD devenus invalides.

Contrôles faits : QA-revue2 et ses planches ; 5 pages (dont `404.html`) à 320, 360, 390, 600, 768, 860, 861, 1024, 1180, 1440 et 1920 px (débordement, cibles, console, navigation) ; axe complet à 390 et 1440 ; CLS et LCP en deux passes ; liens internes et ancres ; texte du `dist/` ; carte comparée à `donnees.json`. Aucune violation axe sérieuse ni critique.

## Corrections annoncées par REVISION-1

| id | résultat | preuve |
|---|---|---|
| F1-1 | vérifié | liens sur une ligne à 320, 360, 390 (bord droit 308 px à 320) |
| F1-2 | vérifié, **avec régression** | `scrollWidth` = fenêtre sur Infos ; voir R2-1 |
| F1-3 | vérifié | 861, 1024, 1180 × 768 : sous-titre sur 2 lignes, bas du bouton à 743, 738, 734 px |
| F1-4 | vérifié | bloc « plan » absent, `50,4627` absent des HTML |
| F2-1 | vérifié | « Photo d'illustration » sous les bols (accueil, carte, sauces) |
| F2-2 | vérifié, défaut nouveau | introduction, bol à droite, bandeau à 768 ; voir R2-2 |
| F2-3 | vérifié | formules citées absentes du `dist/` |
| F2-4 | vérifié | meta sans promesse, bloc répété retiré |
| F2-5 | vérifié | « prix à confirmer » sur les deux Arizona, point au RAPPORT |
| F2-6 | vérifié | « emporter » et « livraison » : 0 occurrence dans les HTML |
| F2-7 | vérifié | « Mercredi à dimanche, 11 h 30 à 14 h 15… » sous l'adresse |
| F2-8 | vérifié | bento en troisième anneau ; note 5 étoiles sur 276 avis conforme au dossier |
| F2-9 | vérifié | onglets à 44 px, aucune cible sous 24 px |
| F2-10 | clos | CLS 0,000 sur 4 pages, 1440 et 390, deux passes ralenties |
| F2-11 | vérifié | pied : coupure entre les deux services seulement |

## Findings

### F1 majeur

1. **R2-1 · Horaires JSON-LD invalides (régression de la révision 1).** `src/data.js:15` (`h()` écrit désormais des U+00A0) et `src/layouts/Base.astro:33` (`hh()` remplace `' h '` avec des espaces ordinaires, qui ne correspondent plus). Le `dist/` contient `"opens":"11 h 30"`, `"closes":"14 h 15"` ; avant la révision (commit c3fd852d0) : `"opens":"11:30"`. Les moteurs attendent `HH:MM` et ignoreront les horaires. Correction : construire le JSON-LD depuis la valeur brute de `donnees.json`, ou `t.replace(/\s*h\s*/, ':')` (`\s` couvre U+00A0) et de même pour l'heure pleine ; vérifier `grep -o '"opens":"[^"]*"' dist/o-poke/raw-skills/index.html`.

### F2 mineur

2. **R2-2 · Le même bol deux fois à l'écran entre 601 et 860 px.** Accueil à 768 × 1024 : `bol-centre` dans un anneau à droite, puis le même plat dans l'anneau du bandeau, 180 px plus bas, avec deux légendes « Photo d'illustration ». Effet de la grille ajoutée pour F2-2 (`src/styles/global.css`). Correction : dans cette plage, masquer l'anneau posé sur le bandeau (ou le bol isolé).

### F3 finitions

3. **F3-1** (reste) : axe modéré `landmark-no-duplicate-contentinfo` sur les 5 pages (`blockquote > footer` sur l'accueil) ; `region` sur `.cta-mobile` à 390 px.
4. **F3-2** (reste) : carte à 1024 et 1440 px, grands vides dans la grille grise ; « Bento » plus petit que « Poké bowl ».
5. **F3-3** (reste) : « Saint- / Rémy » coupé au trait d'union dans le sous-titre (768 et 1440 px) et sur Infos ; utiliser U+2011.
6. **F3-4** (reste, non revérifié) : images OG en polices de repli.
7. **F3-5** (reste) : « Les sauces » à l'adresse `/esprit/`.
8. **R2-3** : à 360 × 640, le bouton « Commander en ligne » du hero finit à 683 px, sous le pli.
9. **R2-4** : « moutarde sucré » sur la page des sauces (libellé du site client, repris fidèlement) : accord à faire confirmer (« moutarde sucrée »).

Hors site : le contraste 4,36 signalé par le QA vient de la sonde d'URL inconnue ; axe sur `404.html` du site ne le remonte pas.

## Ce qui est bien (à ne pas casser)

1. Mise en page sans débordement de 320 à 1920 px, CLS nul, navigation sur une ligne.
2. Carte complète et fidèle, onglets à 44 px, prix douteux signalé.
3. Identité tirée du logo : anneaux des trois formats, roue des sauces, 404 « Ce bol est vide ».
