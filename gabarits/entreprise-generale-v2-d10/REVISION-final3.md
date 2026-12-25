# Révision finale 3 : d10 « L'enveloppe » (jury final 3, A_REVISER, note stricte 6,25)

Ordre : F0, F1, F2 dans l'ordre du critique, F3 à une ligne. Mesures : script Playwright `m.mjs` / `devis.mjs`
(scratchpad `entreprise-generale-v2-final3/`, port 6338), 1440×900 et 390×844, normal et réduit ; grep sur `dist/`.

| # | Niv. | Correction | État | Preuve / raison |
|---|---|---|---|---|
| 7 | F0 | Devis : faux « bien notée », champ fichier intransmissible | fait | Le formulaire dit ce qu'il fait : chapô « Ce formulaire prépare un e-mail adressé à info@… : rien ne part tant que vous ne l'envoyez pas », bouton « Préparer l'e-mail de ma demande », succès « Votre e-mail est prêt : il reste à l'envoyer » + bouton « Ouvrir l'e-mail dans ma messagerie » (mailto: avec sujet et résumé de la saisie). Champ fichier supprimé, remplacé par « joignez-les à l'e-mail ». Mesure : succès visible, `href = mailto:info@…?subject=Demande de devis&body=Bonjour,…Type de travaux : …`, 0 `input[type=file]` ; WARN formulaire-champ-fichier disparu. |
| 8 | F1 | Images qui ne remplissent pas leur colonne | fait | Accueil : grange en 5/7, paire en 4:5 commun, `width:100%` : images 360×450 ×2 dans une colonne de 746 px (x 646 → 1392), 357×446 à 390. Fiche grange : duo en `repeat(2, minmax(0, 500px))` calé à gauche de la grille (x 48 et 587, 500×625), plus de centrage en demi-colonnes ; plafond 500 px (largeur_max) respecté. Onglets : photo calée sur le bord de colonne. |
| 9 | F1 | Relevé en aplat gris au premier écran (390, 768, 0 %) | fait | Fantôme de la photo visible partout (opacité 0,5, désaturé 50 %) sous le trait, plus d'aplat ; le SVG passe au-dessus de la photo : contour et ouvertures restent posés sur la photo en fin de course (opacité 0,55), rangs et bâche s'effacent avec la découverte (`opacity = --haut / 54,88`). Mesure : 1440 haut 54,88 → 0, contour 1 → 0,55, rang 1 → 0 ; 390 au chargement : haut 37,58, photo lisible (capture). Réduit : photo entière + contour à 0,55, identique à la fin du mouvement normal. |
| 10 | F1 | Signature : volet dans une demi-largeur ; couches nommées ; relevé sur d'autres chantiers | en partie | Grille d'ouverture 4/8 : relevé 862 px de large à 1440 (contre ~746), toujours épinglé dans l'écran. Non fait : pleine largeur (la piste exige que la scène tienne dans `100svh − en-tête`, à refondre dans `trait.ts`), couches toiture / isolant / bardage (la photo de la grange ne montre ni toiture refaite ni bardage : rien à nommer sans inventer), relevé d'autres chantiers (un tracé `outils/trace.py` par photo, hors plafond). Priorité de la passe suivante. |
| 11 | F1 | Fiches : demande, travaux faits, résultat | en partie | Bloc « Sur ce chantier » : « Lots réalisés : … » (services liés du dossier) et « Résultat photographié : … » (vue `fini` hors détail). La demande, la commune et la durée sont `null` au dossier (déjà au point 1 de `client/a-demander-au-client.md`) : rien d'inventé. Légendes d'étape : `phase` non fiable (leçon 59), non ajoutées. |
| 12 | F1 | Accueil sans ouvrages finis | fait | Bande « Ouvrages terminés » : 5 vignettes (chantiers dont le dossier a une vue `fini` d'ensemble), texte = type seul, lien « Les 9 réalisations ». |
| 13 | F2 | « Le toit d'abord » sur une longère absente des réalisations | fait | Section retirée (remplacée par la bande des ouvrages finis) ; `transformation-08` absente du HTML de l'accueil. |
| 14 | F2 | Phrases où le site parle de lui-même | fait | Supprimées : « Chaque ligne relie… » (réalisations), « chaque page montre… » (travaux), « Chacune renvoie, quand elle existe sur ce site… » (entreprise). grep dans `dist/` : 0. |
| 15 | F2 | Paragraphes recopiés (visite, TVA, ordre des travaux) | fait | Conseils exemples.json retirés des fiches ; sur les services, seul « Extensions » garde le sien (habiter pendant les travaux) ; visite / préparation / fin ne restent que sur Entreprise, « préparer sa demande » sur Devis. |
| 16 | F2 | « Isolation » / « Bardage » repliés sans signe | fait | `+` / `−` sur tous les onglets (accueil, services, réalisations), lichen et rotation au survol. Mesure : `::after` = « + » sur un onglet fermé. |
| 17 | F2 | Entreprise et zone : listes sombres identiques | en partie | Aplat craie (« Nos engagements », « Où nous travaillons ») avec titre en très grand corps (jusqu'à 5,25 rem), variables de couleur redéfinies dans la section (leçon 43) ; 0 FAIL contraste. Portrait et carte : aucune photo d'équipe ni commune au dossier (déjà demandés). |
| 18 | F2 | Filet « Isolation de façade » sur le jerrican | fait | `.filet--isolant { top: 50% }` : le filet monte sur les panneaux (capture 1440). |
| 19 | F2 | Comptes en faux filtres | fait | Simple phrase : « Parmi eux, 2 constructions neuves, 3 rénovations, 2 extensions et 2 aménagements intérieurs. » |
| 1 | F2 | /realisations/ en grille de vignettes | fait | Liste d'onglets du cahier (9 titres en grand corps, actif en italique lichen, photo à côté, lien « Voir le chantier »). Mesure : 9 onglets, 0 vignette. |
| 2 | F2 | Fiches sans étiquettes reliées | fait | `Cliche etiquettes` rend le sujet en étiquettes reliées par des filets lichen (`.etiquettes`) : 14 étiquettes sur la fiche salle de bain. |
| 3 | F2 | Fiche grange : photos étroites centrées | fait | Voir 8 (duo). |
| 4 | F3 | /services/renovation/ : même photo deux fois | fait | Vignette « Sur nos chantiers » prise hors des photos des onglets : onglets transformation-03/-04, renovation-01 ; vignettes transformation-01, renovation-03. Pignon coupé : photo source, non corrigeable (photo entière demandée). |
| 5 | F3 | Taux de TVA réduit | fait | `grep -rl "taux de TVA réduit" dist/…d10` : 0. |
| 6 | F3 | Fiches sous 250 mots | non faisable | Données null (commune, année, durée) ; WARN page-pauvre 16. |
| 20 | F3 | Légendes en texte alternatif | en partie | Fiches et services : étiquettes ; accueil inchangé (sujet du dossier). |
| 21 | F3 | Devis : moitié droite vide | fait | Colonne contact `.colle` : `position: sticky`, top 124 px après défilement de 700 px. |
| 22 | F3 | Chapô et légendes effacés | fait | `#d6d9da` au lieu de pierre. |

## Contrôle
`controle-gabarit` : 22 pages, **0 FAIL**, 19 WARN (page-pauvre 16, cliche-metier 3 justifiés) → `qa/controle-revision.json`.
`apercu.png` recopié (haut de l'accueil changé : grille 4/8, fantôme).
