# d06 · Onze et des chiffres

## Concept Card
- Idée : la photo de groupe d'un cabinet, case par case, puis son bilan en une ligne. Verbe de mouvement : rassembler.
- Moment (phase 2) : la case « 28 » s'agrandit sur 2 × 2, puis les cinq chiffres se réunissent en bande.
- Profil : cabinet d'une dizaine de personnes (transmission, finance d'entreprise). Voix C3 : « on », « vous », directe.
- Étalon : rhetores.fr (damier chiffres-photos), porté sur noir. Apports : matrix.vc (portraits à intervalles), samhoud (la troupe).

## Système
- Palette : fond #121212, encre #EDEAE4, accent laiton #C9A23A, case #1E1E1E, secondaire #8C8A85 (filets ; le texte discret est #A5A29C).
- Typo auto-hébergée : Playfair Display 500-800 (Google, un seul woff2 variable) pour titres et chiffres (lining) ; Satoshi 400/500 (Fontshare).
- h1 36 px (390) à 72 px (1440) ; chiffres des cases ≤ 56 px ; aucun rayon, aucune ombre.
- Grille : accueil 6 colonnes (200 px au plus, 1 200 px), 3 entre 640 et 1023, 2 sous 640 ; intérieur 12 colonnes (`.cases`, `--n`).
- Motion (M2) : GSAP + ScrollTrigger + Flip à la demande ; état statique = mouvement réduit.
  Signature (rassembler) : scène collante 110 vh, tenir 0 % → case 28 en 2 × 2 (0,08-0,42) → tenir → portraits puis
  chiffres en cascade vers la bande (0,55-0,92) → tenir 100 %. `power2.inOut`, scrub 0,6. Tactile : 28 sur deux colonnes
  au passage (Flip 0,6 s). Entrées « monte » sur familles, cas, bureaux. Survol : légende clip-path + portrait 1,04.
  Mouvement au repos : aucun, par sobriété (un cabinet de transmission ; la mosaïque est le seul système qui bouge).

## Wireframes
```
Accueil 1440                              Accueil 390
[en-tête : nom · liens · tél · propo]     [nom · Appeler · Proposition · Menu]
 H1 (2 lignes)                            H1 (4 lignes)
 chapeau                                  chapeau
 [P][2009][P][ 7 ][P][P]                  [ Demander un entretien ]
 [ entretien ][P][28][P][23]   <- 900px   [P][2009]
 [P][P][ 8 ][P][P][P]                     [P][ 7  ] …
 Cinq chiffres : [ ][ ][ ][ ][ ]          chiffres en liste
 Deux familles (2 colonnes de liens)      1 colonne
 Neuf cas en cases (8/4, 4/8, 4/4/4, 6/6) 1 colonne
 7 bureaux · invitation · pied
/expertises        /expertises/[id]        /etudes-de-cas
 H1                 H1                      H1
 [famille][famille] [question|déroulé]      [cas][cas][cas]  x3 (dépliables, pleine largeur ouverts)
 [E][15][E]         [cas liés|registre]     registre des 28 (liste en colonnes)
 [E ][E ]           savoir · méthode
 [4][E][E] …        voisines
/cabinet                 /contact              /proposition          404
 H1 + présentation        H1                    H1                    H1
 [P][P][P][P][P][P]       [formulaire|appel]    [formulaire|avert.]   [ ][ ][   ]  case vide
 [P][P][P][P][P][entr.]   [bureaux x7]                                [ ][ ][ ]
 atouts · 5 temps · fiche
```

## Test de généricité
Sans les onze portraits réels et les cinq chiffres calculés, la mosaïque n'existe pas. Aucune icône, aucune photo de banque.

## Consignes de construction et façon de les tenir
1. h1 « Consultants en transmission d'entreprise à Namur », plus grand texte ; tél. en en-tête (socle).
2. Portraits `consultants[].photo` (3:4), cases ≤ 200 px, alt = `sujet` d'actifs.json (`data/sujet.ts`), `largeur_max` par Photo.astro.
3. Seul « sans engagement » est écrit ; aucun montant, durée ni délai.
4. Chèques-entreprises : preuve rattachée à Thierry Dehout (cabinet, proposition).
5. FUSACQ : libellé complet + « chiffre déclaré par le cabinet » dans la case et la bande (`data/chiffres.ts`), pas de compteur.
6. Registre : titre, opération, secteur, rôle seulement s'il existe.
7. Aucune citation ; résultat = `references[].resultat`.
8. Atouts toujours précédés d'`atouts_intro` (/cabinet).
9. Méthode : cinq titres dans l'ordre (/cabinet et fiches), phrases de `data/temps.ts`, sans durée.
10. Adresse et forme issues des données ; phrases d'interdits.txt absentes (contrôle).
11. Ni comptabilité ni fiscalité ajoutées ; « montage fiscal » vient du déroulé publié.
12. V1 /contact, V2 /proposition avec avertissement et mention de données ; aucun e-mail général.
13. Logo non utilisé (nom en texte).
14. Aucun cliché de la liste ; l'accroche « Votre partenaire » n'est pas affichée.
15. Numéro de Namur non attribué à Marche, Gosselies, Kain.
16. Pas de route par cas : dépliage dans l'index.
17. Chiffres calculés au build.
18. Cases ≤ 200 px ; seule la case chiffre s'agrandira.
19. Trois états au défilement, épinglage ≤ 150 vh : phase 2.
20. Nom et rôle visibles sous 1024 px et sans survol fin ; au survol ou focus sinon.
21. Fond noir, ni carte arrondie ni ombre.
