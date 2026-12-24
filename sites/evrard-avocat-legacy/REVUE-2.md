# Revue legacy · Avocats Evrard · passe 2

Verdict : **PUBLIABLE** (0 F0, 0 F1, 1 F2, 5 F3)

Idée du site : un cabinet de roulage qui oriente dès le premier écran entre « convoqué ou verbalisé » et « victime d'un accident ».

## Scores /10

- Design : 6,5. Panneaux et route propres au métier ; les pages intérieures répètent le même bloc titre à gauche, texte à droite (planche 1440 des pages victimes, autres matières, contact).
- Usabilité : 8. Deux parcours et téléphone au premier écran à 390 px, lien d'évitement en premier Tab, menu fermé par Échap, formulaire qui refuse le vide et dit que rien n'est envoyé.
- Créativité : 6. La signature vit sur l'accueil et les étapes ; « Autres matières » et « Contact » n'en portent rien.
- Contenu : 8. Les deux raccourcis juridiques et la phrase incohérente sont corrigés ; reste une phrase répétée sur Infractions.
- Technique : 9. 7 pages x 5 largeurs sans erreur ; mobile bridé : LCP 916 à 1368 ms, CLS 0,000, 158 à 198 Ko.

## Vérification des corrections de REVISION-1

| id | résultat | preuve |
|---|---|---|
| R1 | tenu | page Victimes : « Lorsqu'un véhicule automoteur est impliqué… » (`victimes-1440.png`) |
| R2 | tenu | page Infractions : recours limité à « l'état d'ivresse ou dans un état analogue » (planche Infractions, m-03) |
| R3 | tenu, avec répétition | voir R14 |
| R4 | tenu | le PDF AVOCATS.BE répond 200 `application/pdf` |
| R5 | tenu | nouvelle phrase sur le délit de fuite (`site.ts:20`) |
| R6 | tenu à l'écran, partiel dans la source | 0 ponctuation en début de ligne sur 6 pages à 320, 344, 360, 375, 390, 412 et 430 px ; voir R15 |
| R7 | tenu | JSON-LD valide et 9 balises `og:*` sur 7/7 pages ; adresses, téléphone et horaires conformes au dossier ; `og.jpg` typographique ouvert |
| R8 | tenu | aucune requête externe, 3/3 polices chargées |
| R9 | tenu | lignes courtes sur l'accueil ; phrase d'examen sur Accueil et Contact seulement |

## Mesures

- 7 pages (`404.html` compris) x 1440, 1024, 768, 390, 360 px : 0 erreur console, 0 réponse en erreur, 0 violation axe, 0 débordement (aussi à 320 px), 0 lien interne ni ancre morte.
- L'alerte de contraste du QA sur une URL inexistante (`.kyw-footer__note`) ne se reproduit pas sur `404.html` du site.
- Cibles < 44 px : seul « Réalisé par » (181 x 24), composant KYW commun.
- `noindex`, mention, logo KYW, un seul `h1`, `lang` français sur chaque page.
- Grep déontologie § 9 : « spécialiste » (1, accueil, titre affirmé par le site du cabinet, non recoupé à l'annuaire) et « expertise médicale » (2). Aucun chiffre d'ancienneté, avis, comparaison, promesse, tarif inventé ni cas client. Mise en garde du formulaire présente.
- Sloplint sur `src` : 0 FAIL, 2 WARN.

## Findings

### F0, F1

Aucun.

### F2 mineur

**R14 · phrase répétée sur deux blocs voisins** (introduite par la correction R3) · `src/data/site.ts:21-22`, page Infractions.
- « Certaines circonstances peuvent néanmoins mener à un acquittement. » termine « Défaut d'assurance » puis « Contrôle technique et immatriculation », l'un sous l'autre (planche Infractions, m-04 ; WARN `sentence repeated 2x` de l'audit).
- Correction : garder la phrase sous « Défaut d'assurance » ; pour le contrôle technique, écrire « Les sanctions dépendent des circonstances, et un acquittement reste possible dans certains cas. »

### F3 finition

- **R15** · Espaces encore sécables avant « : » : `mentions.astro:14` (« Cabinet principal : », « Cabinet secondaire : »), `mentions.astro:15` (« Téléphone : »), `contact.astro:69` (« Rien n'a été envoyé : »). Sans effet visible aux largeurs testées. Mettre U+00A0.
- **R11** (reste de la passe 1) · Autres matières : « fait partie des autres domaines de compétence […] pour savoir s'il peut traiter votre demande » se contredit. Proposer : « Contactez-le pour exposer votre demande. »
- **R12** (reste) · Victimes à 1440 px : le bandeau coupe le bas du casque (`victimes-1440.png`) ; ajuster `object-position`.
- **R16** · Les cinq étapes d'indemnisation sont reprises mot pour mot sur l'Accueil et sur Victimes ; sur l'accueil, les intitulés suffiraient.
- **R13** (reste, à confirmer avec le cabinet, sans changement de texte) · TVA de la personne physique au pied alors qu'une SRL existe depuis 2025 ; droits sur les trois photos de circulation non établis.

## Ce qui est bien

1. Les deux panneaux d'entrée, lisibles et cliquables dès le premier écran, bureau et mobile.
2. Sobriété factuelle : un seul avocat, aucun portrait ni chiffre inventé, mise en garde au-dessus du bouton.
3. Base technique : aucune requête tierce, CLS nul sous mobile bridé, 0 violation axe.
