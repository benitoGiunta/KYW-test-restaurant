# d10 « L'enveloppe » : état

## Fait (phase 1, 24/12/2026)
- Paquet copié du socle v2, `code_M` M2, polices auto-hébergées, tokens et `src/styles/d10.css`, DESIGN.md.
- 21 pages : accueil, index, 9 fiches, 6 services, devis, entreprise, zone, 404. Build OK.
- Composants : `TraitPhoto` (SVG `src/data/trace.ts` généré par `outils/trace.py`, aligné sur transformation-02), `Onglets`, `Cliche`, `Appel`. Contenu propre : `src/data/d10.ts`.
- controle-gabarit : 0 FAIL, 23 WARN (`controle.json`).

## Fait (phase 2, 24/12/2026)
- Signature : `TraitPhoto` superpose la photo au dessin sous `html.motion` (img = svg au pixel à 1024, 1280, 1440, 390), relevé tracé à l'ouverture (CSS, pathLength), découverte rang par rang par `--haut` (paliers 72,28 / 54,88 / 37,58 / 0 %) et filet lichen de couture ; pilote `src/motion/trait.ts` (genre `trait` ajouté à `motion/gsap.ts`).
- Accueil bureau : scène entière collante dans `.ouverture-piste`, course 140 vh (controle : `epingles` 140 vh) ; mobile, fiche grange et écran bas : une passe de 1,2 s au passage.
- Entrées `rideau` (prop `motion` de `Cliche`) sur les 3 photos de la grange et la longère ; survols par rôle (bouton rempli de bas en haut, filet tracé sous les liens, onglets en italique) ; pas de mouvement au repos (écrit dans DESIGN.md).
- Reduced motion / sans JS : repli phase 1 inchangé (dessin puis photo, rien masqué). Filet 4 s `.trait--libre`.
- Build OK ; controle-gabarit ciblé (accueil + fiche grange) : 0 FAIL, 3 WARN déjà justifiés ; aucune erreur console.
- Captures de preuve (0, 30, 50, 100 % à 1440 ; 390 à mi-passe) : hors dépôt, refaites par la phase 3.

## Fait (phase 2b, pages intérieures, 24/12/2026)
- `d10.ts` : `exemple(id)` (exemples.json lu tel quel), `etiquettesDe(src)` (sujet découpé aux « : ; , »), capacités enregistrées découpées depuis `site.certifications` (`capacitesEnregistrees`, `capacitesDepuis`, `preuveCapacites`, `inscription`), `capaciteService` / `serviceDeCapacite`, `conseilService`, `voisines(r)`.
- `Cliche`, `TraitPhoto`, `Onglets` : prop `etiquettes` (variante fiche du cahier : le sujet en étiquettes reliées par filets lichen, `.etiquettes`). Accueil inchangé (légendes pleines).
- Index : en-tête de collection (9 chantiers, 36 photos, compte par type en serif), onglets en étiquettes avec type · texte · photos · services, section « Par travaux » (service → chantiers en photo).
- Fiche : relevé `.releve` (type, photos dont N en cours, travaux liés), photos en étiquettes (grange : passage trait-photo une fois, étiquettes sous la photo), note de métier du 1er service, conseil selon le type (TVA, habiter pendant les travaux, fin de chantier) + fin de chantier, chantiers voisins (même type puis service commun), chantier suivant.
- Service : relevé (postes, chantiers en photo, capacité soulignée lichen), onglets des inclus en étiquettes, « Avant de nous écrire » (note + conseil exemples.json), « Ce qui est enregistré » (capacités, inscription BCE, source KBO), autres travaux.
- Entreprise : relevé des faits (forme, numéro + statut, TVA, début, ONSS), 10 capacités en deux colonnes (filet lichen + lien service quand une page existe), équipe, engagements, « Comment se passe un chantier » (visite, préparation, fin : exemples.json) avec siège et zone. Section « données » fondue dans le relevé.
- Zone : section « Les travaux, partout dans la zone » (6 services + résumé). Devis : conseil « préparer sa demande » sous les horaires. 404 inchangée (trait seul, M0).
- Premier bloc (1440 / 390) : accueil 2084 piste (708 à 390) ; index 375 / 327 ; fiche grange 663 / 919 ; fiche annexe 677 / 956 ; service toiture 468 / 453 ; service intérieur 521 / 503 ; devis 360 / 273 ; entreprise 512 / 621 ; zone 327 / 245 ; 404 359 / 271. Aucun débordement, aucune erreur console.
- Mots visibles : accueil 356 ; index 249 ; fiches 276 à 340 (abords 297, annexe bois 297, annexe brique 340, grange 305, combles 284, garage 299, maison baie 288, salle de bain 276, terrasses 302) ; services 263 à 311 (neuf 284, extensions 263, extérieur 311, intérieur 291, rénovation 267, toiture 297) ; devis 206 ; entreprise 372 ; zone 199 ; 404 24.
- Build OK ; controle-gabarit complet : 0 FAIL, 6 WARN (cliché ×3 faits du client ; page-pauvre zone 199, combles et salle de bain depuis corrigées : contrôle des 9 fiches ensuite 0 FAIL, 1 WARN cliché). phrases-copiees-accueil : plus aucune (étiquettes).

## Reste
- Services sous la cible du cahier (300) : extensions 263, rénovation 267, neuf 284 (matière épuisée : 2-3 inclus, aucun détail client) ; zone 199 (cahier 180, WARN page-pauvre à 250 justifié).
- Phase 3 : controle complet 21 pages, captures, apercu.png (attention : à 1440 × 900 au chargement, le dessin est en cours de tracé pendant ~1,8 s ; capturer après 2,5 s), FICHE.md, RAPPORT.md.

## WARN à justifier
- page-pauvre (1) : zone 199 mots (cible cahier 180 atteinte, matière épuisée).
- cliche-metier (3) : « devis gratuit » (FAQ et méthode du client, une fois par page) et « 25 ans d'expérience » (Eric Depasse) sont des faits du dossier.

## Pièges
- Course collante : piste allongée par `::after` (un padding ne marche pas). Ne pas remettre `.ouverture__texte` collant quand `.est-piste` est posé (double épinglage).
- trait.ts ne pose la piste que si `.ouverture` tient dans `100svh − en-tête` (min-height 100svh − en-tête sous 1024 px × 700 px de haut) ; sinon passe unique.
- `/services/...` et fiche combles sont proches de 100 mots : ne pas retirer les notes ni les inclus.
- annexe-05 : uniquement dans l'onglet EPDM.
- La capture complète des 21 pages prend plus de 5 min : cibler avec `--pages accueil`.
- Étiquettes : une virgule dans un sujet coupe l'étiquette ; un sujet sans ponctuation reste une seule étiquette (longue à 390, elle passe à la ligne).

## Phase 3 (QA, essai 1, 24/12/2026) : terminée
- Build OK ; `qa/controle-build.json` : 21 pages, 0 FAIL, 4 WARN (justifiés dans RAPPORT.md).
- Corrigé : notes internes des sujets (`charger.ts`), intertitre des fiches ; FICHE.md, RAPPORT.md, apercu.png écrits.
- Reste : rien pour le build.

## Révision 1 (jury p1, 24/12/2026) : faite
- Voir REVISION-1.md : 8 F1 traitées (entreprise : photo de chantier, portrait demandé au client), 11 F2 faites ou en partie, 2 non faites (longère / EPDM sans photo au dossier, retouche avant/après).
- Nouvelle page `/services/` (menu « Travaux »), composant `Vignettes`, `legendeCourte()`, signature au défilement sous 1024 px, 1er rang visible au repos.
- controle-gabarit : 0 FAIL, 18 WARN (page-pauvre 15 à justifier ou compenser en finition, cliche-metier 3).

## Révision 2 (jury p2, 24/12/2026) : faite
- Voir REVISION-2.md et JURY-2.md : 2 F0 et 4 F1 traitées (toiture : en partie, rien au dossier), F2 faites ou en partie sauf zone (carte sans données) et variante onglets/étiquettes (contraire aux F1 du jury p1).
- Signature : fantôme de la photo sous le relevé, faîtage prolongé hors cadre (`trait__faite`), course 80 vh ; trait-photo ajouté sur `/services/toiture-facade/`.
- Devis : 6 métiers + Autre, présélection `?travaux=<id>` (Appel `travaux`).
- controle-gabarit : 0 FAIL, 13 WARN (page-pauvre 10, cliche-metier 3).
- Reste (finition) : carte de zone si communes fournies, trait sur d'autres métiers, portrait.

## Fait (révision finale, revue de collection, 24/12/2026)
- Voir `REVISION-collection.md` : faîte hors cadre retiré (SVG `overflow: hidden`), deux rangs du bas en photo dès le départ (paliers 54,88 / 37,58 / 0), fantôme 0,3 ; « (chantier en cours) », « Chantier en cours » et comptes de photos retirés ; « Ce qui a été fait » supprimé ; devis en une colonne sous 400 px.
- controle-gabarit : 0 FAIL, 18 WARN (page-pauvre 15, cliche-metier 3) → `qa/controle-revision.json`. `apercu.png` recopié.
- Piège : le pignon de la grange n'est sur aucune photo (original blanc au-dessus du toit) : ne pas le redessiner hors de la boîte.

## Révision finale 2 (jury final 2, A_REVISER 6,45, 24/12/2026) : faite en partie
- Voir `REVISION-final2.md` et `JURY-final2.md` : F0 horaires fait ; F1 faits : toiture au pixel (relevé en tête 5/7), plafond `--lmax` des photos, trait d'union (unicode-range), CTA court hors pages toiture, champ fichier du devis ; F1 en partie : fantôme et trait au téléphone ; F1 non faits : relevé sur chaque chantier, blocs répétés des fiches (données null).
- F2 faits : toiture premier écran et réduit, course 50 vh, preuve humaine sur l'accueil, statut horaire ; F3 : relevé des services, chapeau entreprise, 404, horaires répétés.
- controle-gabarit : 0 FAIL, 20 WARN (page-pauvre 16, cliche-metier 3, formulaire-champ-fichier 1 : champ demandé par le jury) → `qa/controle-revision.json`. apercu.png inchangé (haut de l'accueil identique).
- Reste (priorité) : relevé annoté sur la photo de tête des fiches et les cartes (F1 créativité), /realisations/ en onglets (F2), paire Avant / En cours, fiches à demi-colonne, photo à fond perdu et section contrastée, en-tête à 390, compteurs de l'index, grange répétée sur rénovation.

## Révision finale 3 (jury final 3, A_REVISER 6,25, 25/12/2026) : faite en partie
- Voir `REVISION-final3.md` et `JURY-final3.md` : F0 devis (brouillon d'e-mail mailto, plus de champ fichier) fait ; F1 colonnes remplies, photo visible sous le relevé, ouvrages finis à l'accueil faits ; F1 signature et récit des fiches en partie.
- F2 faits : réalisations en onglets, étiquettes reliées sur les fiches, duo de la grange, longère retirée, phrases méta, conseils recopiés, signe + des onglets, filet isolant, comptes en phrase ; aplat craie entreprise/zone (en partie).
- controle-gabarit : 0 FAIL, 19 WARN (page-pauvre 16, cliche-metier 3) → `qa/controle-revision.json`. apercu.png recopié.
- Reste (priorité) : signature pleine largeur (refondre la condition de piste de `trait.ts`), relevé tracé sur d'autres chantiers (`outils/trace.py`), portrait et carte (données client).
- Piège : un `define:vars` crée des `const` : une variable nommée comme une `const` du script (ici `nom`) casse tout le script en silence (présélection `?travaux=` comprise).
