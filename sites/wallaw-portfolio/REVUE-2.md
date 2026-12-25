# Revue portfolio · Wallaw · passe 2

Verdict : PUBLIABLE (F0 : 0 · F1 : 0 · F2 : 0 · F3 : 8)

Lecture en une ligne de l'idée du site : les quatre verbes de l'accroche du cabinet s'ouvrent un à un sur la phrase qui les prouve.

Scores /10
- design : 7. Typographie et brun du logo tenus sur les 8 pages (`p1440.png`) ; interlignes vides dans deux titres (F3-1).
- usabilité : 8. Téléphones et adresse au premier écran de 320x640 à 1366x768, ancres à 72 px (bas d'en-tête), 0 focus masqué à 390.
- créativité : 7. La pile des verbes est propre à ce cabinet, et une phrase est lisible à chaque arrêt (`psig.png`).
- contenu : 8. Les couples avocat et matière collent à la page équipe du cabinet ; aucun montant ni fait ajouté.
- technique : 9. axe 0 violation (8 pages, 1440 et 390), 0 erreur console, 0 débordement de 320 à 1440, 0 lien interne mort.

Captures : `.shots-wallaw-portfolio-revue2/` (agent captures) et `.shots-wallaw-portfolio-relecture2/` (`p1440.png`, `p390.png`, `psig.png`). Mesures : `.logs/wallaw-portfolio-mesure2-out.log`, `.logs/wallaw-portfolio-cible2-out.log`, `.logs/wallaw-portfolio-btn-out.log`.

## Vérification des corrections de REVISION-1

| id | état | preuve |
|---|---|---|
| F0-1 procédure pénale | corrigé | `data/site.ts:130-131` ; Bothy et Embrechts : « Droit pénal » seul (Matières et fiches) |
| F0-2 droit des personnes | corrigé | fiche Bothy sans « Droit des personnes » ; les 4 listes comparées à `equipe.txt`, 0 écart |
| F1-1 pourcentage | corrigé | une phrase, « En complément d'honoraires de base… », sous le taux horaire et le forfait ; plus de note de relecteur (voir F3-2) |
| F2-1 phrases du hero | corrigé | 1440x900, 1280x720, 1024x660, 1366x768 : à chacun des 9 arrêts et au retour, une phrase à opacité 1, non coupée |
| F2-2 focus sous l'en-tête | corrigé | Tab et Maj+Tab à 390 sur accueil, Matières, Avocats, Contact : 0 masqué |
| F2-3 cibles 44 px | corrigé | 320 et 390 : restent l'e-mail en pleine phrase des Mentions et le lien du paquet KYW (24 px) |
| F2-4 liste des fiches | corrigé | matières par famille (`p1440.png`, `p390.png`) |
| F2-5 droit collaboratif | corrigé | phrase d'accueil sans « meilleur », agrément, explication d'une ligne dans « Le cabinet » |

## Findings

Aucun F0, F1 ni F2.

### F3 (finitions)
- **F3-1 · interligne vide dans des titres.** `p1440.png` et `p390.png` : « LES / AVOCATS » et « PAGE / INTROUVABLE » ont un grand blanc sans phrase, qui se lit comme un défaut d'espacement (`components/Empile.astro:17`, `styles/base.css:59`). Correction : interligne normal quand il n'y a pas de phrase à insérer.
- **F3-2 · phrase sans verbe aux honoraires** (`pages/honoraires.astro:24`). Correction possible : « …tenant compte du résultat obtenu, est aussi pratiqué. », en gardant « En complément d'honoraires de base » en tête.
- **F3-3 · « Appeler » de l'en-tête n'appelle pas** : il mène à `/contact/#joindre` (`components/Header.astro:16`). Les numéros restent directs dans le premier écran de chaque page. Correction possible : libellé « Joindre ».
- **F3-4 (ex F3-1)** : trame de points sur les visages au téléphone (`p390.png`, `styles/base.css:96-97`).
- **F3-5 (ex F3-2)** : accueil, les lignes de matières ne réagissent pas ; seuls les titres de famille sont des liens.
- **F3-6 (ex F3-3)** : charte aux temps modifiés (« sera empreinte » devenu « est empreinte », « privilégiera » devenu « privilégie ») ; reprendre mot pour mot (`data/site.ts:54-57`).
- **F3-7 (ex F3-4)** : « Surendettement et règlement collectif de dettes » suivi de « Surendettement, insolvabilité » (`data/site.ts:149`).
- **F3-8 (ex F3-5)** : `og.jpg` à jour, moitié droite vide.

## Contrôles passés
- Contrôle métier relancé : aucune ligne ALERTE. `avocats.be/deontologie` et `aide-juridique` en 200, polices tierces 0. Le « � » de la sortie est une coupe d'affichage (0 dans `dist/`).
- Grep § 9 : « spécialis » (intitulé d'un diplôme), « garanti » (charte reprise par le cabinet), « 21 % » (TVA publiée) : admis. Aucune note de travail visible.
- Mentions contre § 7 : structure, quatre avocats et barreau, trois BCE, adresse, `tel:`, `mailto:`, Ordre, code, vie privée. Aucun stockage navigateur.
- Formulaire : mise en garde présente, sans valeur fictive ; JS coupé, bouton désactivé, l'URL ne change pas, repli téléphone et e-mail ; envoi vide bloqué. Script inchangé depuis la passe 1.
- Mouvement réduit et sans JS : les quatre phrases présentes ; 0 animation en cours au repos.
- Pied KYW, mention et `noindex` sur les 8 pages. Les deux lignes du pied sont à 12 px : paquet commun `packages/kyw-footer`, hors du site.
- WARN d'audit : phrases répétées (deux avocates au même parcours) ; « no robots.txt » et « no sitemap » faux (présents dans `dist/`).

## À vérifier hors site (avant envoi au cabinet)
- Lien actuel de C. Bothy et A. Embrechts avec Wallaw (l'annuaire leur donne un cabinet propre).
- « Nous vous représentons devant toutes les juridictions » est la phrase du cabinet ; en matière civile, la Cour de cassation est réservée à ses avocats.

## Ce qui est bien (à ne pas casser)
1. La pile des quatre verbes : quatre états francs au bureau, tout ouvert au téléphone et en mouvement réduit.
2. Téléphones et adresse dès le premier écran à toutes les largeurs.
3. Matières en cinq familles, mêmes groupes sur les fiches, avec des liens dans les deux sens.
