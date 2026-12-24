# DESIGN · consultants-gestion d08 « Proposition en une phrase »

## Concept Card
- Idée : le formulaire V2 est l'ouverture. Une phrase à compléter sur outremer ; les champs sont des soulignés lavande.
- Métaphore : la lettre de mission commence par une phrase. Verbe de mouvement : remplir. Émotion : facilité. Voix : franche (C3).
- Signature (phase 2) : le besoin choisi complète la phrase et fait apparaître son résumé dessous. Images fixes : 0 % phrase vide ;
  50 % à moitié remplie ; 100 % complète avec résumé. Phase 1 : déjà fonctionnelle en CSS (`:has(option:checked)`).
- Références : mercury (champ soudé au bouton), rhetores (la réponse se compose), august-debouzy (un écran, une question).
  Étalon mercury : évidence du héros-formulaire, sans halo ni capture d'interface.

## Système
- Couleurs : outremer #1F33C4 (ouverture, en-tête), blanc, foncé #121E78, lavande #8FA0FF (soulignés et filets, jamais
  un petit texte), clair #E4E8FF. Bandes `.ton-outremer`, `.ton-fonce`, `.ton-clair`, `.ton-blanc` (base.css).
  Erreurs sur fond sombre : #FFE08A.
- Typo : Switzer (Fontshare) 400, 500, 700, auto-hébergée. h1 30 → 72 px ; phrase 22 → 50 px, interligne 1,82 (1,7 mobile).
- Grille : 75rem, colonnes 5/7 dès 900 px ; phrase sur 62rem. Radius 0, boutons 2 px. Aucune texture ni ombre portée.
- Imagerie : typographie seule ; portraits N&B en vignettes sur /cabinet et les associés sur l'accueil.
- Mouvement : M0 (aucun JS d'animation) ; transitions CSS d'état seulement (trous, jauge, réponse en marge par
  `@starting-style`), coupées par la règle reduced motion du socle.
- Signature (phase 2) : colonne « Selon votre besoin » en marge ≥ 1200 px, la ligne choisie s'allume et se déplie ;
  jauge de remplissage (filet, puis bouton collant à 390).

## Wireframes
```
Accueil                                 Fiche /expertises/[id]
[Closing  liens  tél  Proposition]      [en-tête]
| H1 (2 lignes, 72px)             |     | fil, h1 expertise, question      |
| sous-titre                      |     | phrase préremplie + envoi        |
| Je m'appelle ___, je dirige ___ |     | clair : ce que nous faisons 5/7  |
| ___, et je souhaite ___. ___    |     | blanc : dossiers publiés         |
| Répondez-moi à ___ [Recevoir]   |     | clair : au registre              |
| résumé du besoin / mentions     |     | foncé : besoins voisins + CTA    |
| clair : 8 besoins, 2 familles   |
| foncé : ce que contient demande |     /etudes-de-cas
| clair : 23 (FUSACQ) + cas + LdF |     | outremer : h1                    |
| clair : associés                |     | 9 phrases dépliables (details)   |
| foncé : entretien               |     | foncé : registre 2 colonnes      |

/expertises            /cabinet                       /contact
| h1 question     |    | h1 + phrase de présentation| | h1 + phrase V1 + envoi |
| famille 5 | 4 q |    | fiche | approche, atouts   | | avant d'écrire (Q/R)   |
| famille 5 | 4 q |    | méthode (5 titres)         | | tél, adresse, bureaux  |
| foncé approche  |    | foncé équipe (vignettes)   |
                       | bureaux, publications      |

/proposition                       404
| h1 + phrase longue (facultatifs)| | h1 « Cette page n'existe pas »       |
| clair : mission en cinq temps   | | Je cherchais plutôt [liens soulignés] |
| foncé : chèques-entreprises     | | retour accueil, téléphone             |
```

## Test de généricité
Les besoins proposés dans la liste sont les huit expertises du cabinet, la phrase dit « céder mon entreprise », « lever des
fonds » : la page ne se transpose pas à un autre métier sans être réécrite. Aucune icône, aucune carte, aucune pilule.

## Consignes du cahier
| Consigne | Tenue |
|---|---|
| h1 plus grand, métier + Namur ; tél. en en-tête | h1 72/30 px ; EnTete du socle, lien tel: |
| Portraits | `Portrait.astro` borne à largeur_max ; affichés à 180 px au plus en équipe |
| Premier entretien | seul « sans engagement » |
| Chèques-entreprises | texte `preuve`, rattaché à Thierry Dehout ; aucun taux |
| FUSACQ | libellé complet + « chiffre déclaré par le cabinet », sans compteur |
| Registre | 28 lignes, rôle seulement si présent, aucun montant |
| Aucune citation de client | résultats repris de `resultat` ; R-Medic sans |
| Atouts avec `atouts_intro` | sur /cabinet (retirés de l'accueil) |
| Méthode 5 titres sur /cabinet | vérifiés au grep ; descriptions tirées d'exemples.json |
| V1 / V2, avertissement, RGPD | PhraseEntretien / Phrase ; `MentionDonnees` sous chaque formulaire |
| Logo orange | non utilisé (nom en texte dans l'en-tête) |
| Études de cas | pas de route par cas, `<details>` ; l'ancre ouvre le cas |
| Phrase ≥ 40 % de la hauteur, 4 lignes+ (critique) | 364 px sur 900 à 1440 ; e-mail et bouton visibles (bas à 782 px) |
| Après envoi | « Votre demande est bien reçue », aucune promesse |

## Écarts assumés
- Échéance : options du socle chiffrées (« Dans les 3 mois ») remplacées dans `fiche.json` par « Dès que possible, Cette
  année, L'an prochain, Sans date arrêtée » (FAIL valeur absente des données).
- « Bouton collant en bas » à 390 : le bouton d'envoi est `sticky` dans le formulaire seulement (pas de barre globale en
  plus de l'en-tête, garantie du socle).
