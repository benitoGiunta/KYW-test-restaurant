# Revue portfolio · Englebert · passe 2

Verdict : PUBLIABLE (0 F0, 0 F1, 0 F2, 8 F3)

Lecture en une ligne de l'idée du site : un aplat orange et la phrase du cabinet en très grands mots qui s'écartent, puis un dossier typographique sobre avec les photos du cabinet.

Scores /10 :
- Design : 8. Titre entier sous l'en-tête à toutes les tailles testées, chapôs placés sous les titres.
- Usabilité : 8. « Écrire au cabinet » et le numéro sont dans le premier écran de 1440 x 900 à 360 x 640.
- Créativité : 8. Les mots restent écartés au mobile et à la tablette.
- Contenu : 8. Aucun fait faux ni chiffre interdit relevé ; restent des détails (R15 à R17).
- Technique : 9. axe : 0 violation sur 12 pages à 1440 et 390 ; `scrollWidth` égal à la fenêtre ; 0 erreur console ; 0 lien interne en échec (12 liens).

## Vérification de REVISION-1 (9 annoncés, 9 confirmés)

| id | état | preuve |
|---|---|---|
| R1 | confirmé | « 20 ans » : 0 occurrence dans `dist/` ; page procédure civile sans durée |
| R2 | confirmé | en-tête à 72 px ; haut de « Derrière » : 1440x900 = 106, 1366x768 = 95, 1280x720 = 95, 1024x700 = 107, 1024x600 = 105 ; boutons dans l'écran |
| R3 | confirmé | `h2` = accroche sur les trois matières ; « Ce que cela recouvre » sur liberté d'expression seule |
| R4 | confirmé | chapô sous le titre (cabinet, avocat, publications, matières) ; honoraires sans chapô |
| R5 | confirmé | « il y a une cause » : 0 ; phrase « procédure » seulement dans la liste des matières ; spécialisations 2007 et 2012 conformes à `donnees.json` |
| R6 | confirmé | trois phrases entre guillemets, signées Jacques Englebert, retrouvées dans `site-actuel/textes/` |
| R7 | confirmé | « Les correspondances se font par e-mail, sans courrier papier. » |
| R8 | confirmé | phrase neutre en fin de page Honoraires, conforme à `honoraires.methode` |
| R9 | confirmé | 390x844, 390x667, 360x640 : titre écarté, identité, deux boutons ; pas de débordement |

## Contrôles

- Grep déontologique : « spécialisation / spécialisé » prouvés (`donnees.json`) ; « 5 % » issu des conditions générales. Aucune trace d'Élodie De Backer ni d'Audrey Adam.
- Reduced motion : aucun élément de `main` à opacité inférieure à 0,1 sur l'accueil.
- QA-revue2 : la violation de contraste et la petite cible de la « 404 » viennent de la réponse brute de `serve.mjs` ; `404.html` du site : 0 violation.
- QA-revue2 ne couvrait que 3 pages : les 12 pages ont été recapturées ici (script hors dépôt).
- Build non relancé : `dist/` (08:21) est postérieur à `src/` (08:20).

## Findings (finition, aucun ne bloque)

- R10 · F3 (reste) · `src/pages/honoraires.astro:16` : « TVA : BE 0836.707.647 » sur la page Honoraires ; déjà dans les Mentions. Retirer.
- R11 · F3 (reste) · contact : libellés et messages à 15 px, note sous le bouton et légendes photo à 14 px (déontologie § 8 : 17 px). Agrandir.
- R12 · F3 (reste, non re-testé) · contact : aucun `novalidate` dans `src/` ; garder un seul mode de message d'erreur.
- R13 · F3 (reste) · `src/data/site.ts:38` : « Chiens de garde de la démocratie » listé comme un thème.
- R14 · F3 (reste) · Mentions « Les avocats du cabinet » (un seul avocat) ; accueil « Toutes les publications reprises ici » vers un choix de publications.
- R15 · F3 · `src/data/site.ts:85` : sous le titre « Sans frais administratifs », la citation parle de dématérialisation et d'accès aux dossiers, pas de frais (capture cabinet 1440). Changer le sous-titre ou placer la citation sous « Sans papier ».
- R16 · F3 · publications : la phrase « Adepte de la doctrine engagée, mon activité… » est entre guillemets mais sans nom visible sous « La doctrine ». Ajouter « Jacques Englebert », comme sur la page Cabinet.
- R17 · F3 · honoraires : le `h1` (masqué à l'écran) et le premier `h2` portent le même texte, « Honoraires, frais et débours » ; un lecteur d'écran l'entend deux fois. Changer le `h2`.

## Ce qui est bien

1. L'ouverture orange tient de 1440 x 900 à 360 x 640, avec les deux actions dans le premier écran.
2. Les faits et les titres reconnus sont sourcés ; les phrases à la première personne de la page Cabinet sont attribuées.
3. Formulaire avec mise en garde au-dessus du bouton, aucun envoi simulé ; mention, logo KYW et noindex en place.
