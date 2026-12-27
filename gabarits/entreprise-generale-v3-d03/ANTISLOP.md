# Anti-slop entreprise-generale-v3-d03 (27/12/2026)

Impeccable avant : 8 distincts (slop 6) ; 6 après les mêmes faux positifs (slop 6). Après : 0 distinct (slop 0).
Contrôle strict : 0 FAIL. WARN avant → après : 19 → 2 titre-deux-points (socle) + devis gratuit.
DA protégée : fond #F8F8F6, olive #5C6721, Hanken Grotesk, table des services à ligne ouvrante.

Textes réécrits (exemples) :
- « Pour une construction neuve, le terrain est d’abord nivelé… » (« commence sous terre » retiré)
- « La rénovation reprend l’existant… » ; « Toiture plate étanche, isolation et bardage de façade. »
- « Parlez-nous de votre projet » ; « du gros œuvre aux abords » ; « se répondent », « trouve sa place » retirés

Retirés (ne jamais remettre) : surtitre `.tete__famille` des pages services (kicker-above-heading ×6) ; capitales espacées de `.table__categorie`, `.panneau-services__famille`, `.sommaire__famille`, `.sommaire__nom`, `.tete__famille`.

Signalements gardés (`qa/impeccable-faux-positifs.json`) : cramped-padding de sections, pied et filet de table.
Faits : aucun ajouté ni retiré ; aucun écart avec `client/` relevé.

Tics communs (session mère, non modifiés) :
- `src/components/Formulaire.astro` (socle) : « Votre e-mail est prêt : il reste à l’envoyer » (titre-deux-points) → « Votre e-mail est prêt à envoyer ».
- données : « devis gratuit » (cliche-metier, fait du client, gardé) ; `src/data/demo.ts` présentation à deux-points (« … réception: un seul numéro… »), sans espace avant « : ».
