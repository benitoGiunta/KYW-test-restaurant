# DESIGN · consultants-gestion d02 « Chemises de dossiers »

## Concept Card
- **Idée** : un tiroir d'archives vu de dessus. Neuf chemises kraft couchées, empilées en profondeur, dont seuls les onglets dépassent. On soulève un onglet, le dossier s'ouvre à plat (contexte, intervention, résultat s'il existe).
- **Métaphore** : le tiroir du cabinet, où chaque dossier accompagné est rangé.
- **Verbe** : soulever. **Parcours** : V5 (lire les dossiers) puis V1 (entretien). **Gamme** : G1. **Ton** : C2, narratif et sobre.
- **Émotion** : curiosité, puis estime.
- **Genericité** : sans les neuf références nommées avec accord, le tiroir est vide ; un cabinet sans cas publiés ne peut pas reprendre la page.

## Système
- **Palette** : fond carton gris-bleu `#C9D2D8` ; encre `#1A2026` ; kraft `#D8B98A` (plus sombre vers le fond du tiroir) ; accent `#C98A2B` (onglet soulevé seulement) ; filet `#9AA6AE` (parois du tiroir) ; papier froid `#EEF1F2` (feuilles dans les chemises) ; discret `#35404A`.
- **Typo** (Google Fonts, auto-hébergées, variables) : Fraunces 300/600 opsz 144 (titres, interlettrage -0,02em) ; Geist 400/600 (texte, noms sur les onglets) ; Geist Mono 400 (secteurs, légendes, ≤ 2 lignes). Geist Mono a un zéro barré : sa `@font-face` exclut les chiffres (`unicode-range`), qui retombent sur Geist.
- **Grille** : 12 colonnes, enveloppe 80rem. Accueil : tiroir colonnes 1-7, titre 9-12. Chemise ouverte : 10 colonnes centrées.
- **Forme** : angles 2px sur les chemises, 4px en haut des onglets ; ombre courte entre deux chemises (objets empilés, pas de cartes blanches flottantes). Grain carton 3 % (SVG feTurbulence).
- **Rythme** : sections espacées de 160px (96px à 390), un objet fort par écran.
- **Mouvement (code M1)** : entrée des chemises du fond vers le devant puis Yvelec soulevée ; clic = bascule transitoire (rotateX sur le bord bas, perspective ≈ 3,2 × hauteur) puis View Transition vers la fenêtre, fermeture vers l'onglet ; sections en `data-motion` M1 ; aucun mouvement au repos. Reduced motion : état final d'emblée, fenêtre sans transition.

## Wireframes

### Accueil, 1440
```
[Closing]        Accueil Expertises Études Cabinet Contact   [+32 (0)81 41 29 23] [Demander un entretien]
┌──── tiroir (col 1-7) ─────────────────────┐   h1 Transmission et levée
│  [Fidusud]                                │      de fonds à Namur :
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓[Synaco]▓▓▓▓▓▓▓▓ │      neuf dossiers
│  [Yvelec ↑]▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │   sous-titre
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓[Omega Group]▓▓▓ │   [Demander un entretien]
│  ... (neuf onglets en quinconce)          │   Voir les dossiers à plat
│ ═════════ façade du tiroir ═══════════════ │
└───────────────────────────────────────────┘
        ┌ chemise ouverte à plat : Synaco (col 2-11) ┐
        │ contexte | intervention + résultat         │
[Transactions]            [Conseil financier]   (deux chemises larges)
registre : 28 opérations en lignes serrées sur une feuille
associés : trois onglets nominatifs (sans photo)
invitation au premier entretien + téléphone
pied entreprise + pied KYW
```

### Accueil, 390
```
[Closing]      [Appeler][Entretien][Menu]
h1 (34px)
sous-titre
tiroir pleine largeur : onglets alternés gauche/droite, sans chevauchement
... chemise en une colonne, puis familles, registre, associés, invitation
```

### /expertises
```
h1 · approche
┌[Transactions]──────────┐ ┌[Conseil financier]─────┐
│ 4 expertises listées   │ │ 4 expertises listées   │
└────────────────────────┘ └────────────────────────┘
méthode (cinq titres) · appels
```

### /expertises/[id]
```
fil · h1
┌[dossier]──────────────────────────────────────────┐
│ la question du client     │ le déroulé            │
│ résumé, voix              │ petit tiroir des cas  │
└───────────────────────────────────────────────────┘
registre du même type · appels
```

### /etudes-de-cas
```
h1 « Neuf dossiers à plat »
grille 3 × 3 de chemises à plat ; une chemise ouverte prend toute la ligne (double page)
```

### /cabinet
```
h1 · présentation · fiche signalétique (dont le chiffre FUSACQ)
méthode (cinq titres) · atouts avec leur phrase d'introduction
onze chemises nominatives : onglet = nom et rôle ; ouverte = portrait en tirage à bord blanc et parcours
```

### /contact
```
h1 · invitation
┌[Entretien]── formulaire V1 ──┐  bureaux (7 onglets)
└──────────────────────────────┘  téléphone
questions fréquentes
```

### /proposition
```
h1 · avertissement de confidentialité
[Vous] [Votre société] [Votre besoin]
┌ dossier à remplir (formulaire V2) ┐  méthode, chèques-entreprises (Thierry Dehout), téléphone
```

### /404
```
chemise vide « Dossier introuvable » + liens / et /etudes-de-cas
```

## Consignes de construction : comment elles sont tenues
| Consigne | Tenue par |
|---|---|
| h1 plus grand texte, métier + Namur, téléphone en en-tête | h1 critique « Transmission et levée de fonds à Namur : neuf dossiers » ; h2 bornés sous sa taille ; `EnTete` avec `appeler` |
| Aucun texte d'onglet sous transformation 3D ; client ≥ 14px | empilement 2D par décalage et retrait de largeur ; client 15px (14px à 390) |
| Onglets : client, secteur, expertise tels quels ; lisibles sans survol | `Tiroir.astro`, données de `references[]`, nom d'expertise de `expertises[]` |
| Pas de tranches verticales ni d'éventail ; fond gris-bleu ; h1 à droite | grille 7 + 4, tiroir horizontal |
| Portraits bornés (`largeur_max`), alt = sujet d'actifs.json, aucune photo à l'accueil | `Portrait` (≤ 320px) ; alt repris de `site.actifs[photo].sujet` |
| Entretien « sans engagement » seul, aucun honoraire ni délai | `premierEntretien` ; `apres_envoi` jamais affiché |
| Labellisation = Thierry Dehout seul ; FUSACQ libellé complet + « chiffre déclaré » ; atouts avec leur intro ; 28 opérations, rôle seulement s'il existe ; aucune citation ; R-Medic sans résultat | composants conditionnés aux champs ; le résultat vient de `references[].resultat` |
| Méthode : cinq titres sur /cabinet, sans durée ni livrable | `site.methode` + descriptions réécrites depuis `exemples.json` |
| Adresse, SRL, aucune phrase d'interdits.txt, aucun conseil comptable ou fiscal | données telles quelles, voix dans `src/data/voix.ts` |
| V1 et V2 avec leurs champs, avertissement, mention RGPD, aucun e-mail général | `Formulaire` du socle + `MentionDonnees` |
| Bureaux sans numéro propre : pas de numéro | numéro affiché seulement s'il diffère de celui de Namur (ou bureau de Namur) |
| Pas de /etudes-de-cas/[id] ; chaque cas se déplie | `<details>` dans l'index, ancre `#<id>` |
| Ni clichés ni logo en illustration | voix relue ; nom en toutes lettres en en-tête |
