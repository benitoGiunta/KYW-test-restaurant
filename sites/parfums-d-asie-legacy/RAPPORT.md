# Parfums d’Asie · variante legacy · 2026-11-30 (QA, phase 3)

## QA corrigée
- Bug de contenu : « Bœuf sauté sauce teppan » affichait « n° , 16,00 € » (regex trop large, plats sans numéro). Regex resserrée (`^bœuf.*teppan`) et numéro omis s’il manque : seul « n° 62A, 14,00 € » reste.
- 404 : contraste de la note du pied KYW (4,36:1) corrigé par une surcharge de couleur dans page.css (paquet footer intact) ; recapture ciblée : 0 violation axe.
- `<address>` en italique par défaut (mobile) : `font-style: normal`.
- `twitter:card` ajouté dans Base.astro.
- Build final vert ; `kyw-footer` et noindex présents sur index et 404.

## Non traité (faux positifs ou hors périmètre)
- WARN robots.txt, sitemap : faux positifs connus sous base. Survols par couleur seule : acceptés (focus et :active présents). Cible tactile 91x22 du numéro de téléphone (lien en ligne) : laissée.
- Phrase d’horaires répétée 6 fois : tableau des jours, voulu.
- Sloplint complet, finish review sous-agent et entrée `.hallmark/log.json` non refaits dans cette passe de test (pas d’outil Agent ; budget).

## Placeholders et faits manquants
- Aucun champ `.fill` ajouté. Pas d’avis ni de métrique inventés. Formulaire de réservation sans envoi (maquette), sans champ heure. Placeholders éventuels : voir DESIGN.md.

## Matériel
- Photo la plus utile : plat signature (canard laqué) en gros plan pour la section « Les plats à retenir ».
