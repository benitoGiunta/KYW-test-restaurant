# d09 : rapport

Concept : une rénovation électrique découpée comme un métré, en quatre lots portés par quatre objets réels du client.

## QA (23/12/2026)
- Build : 15 pages. Audit : 0 FAIL, 4 WARN. Erreurs console : 0. Débordement à 360, 390, 1024 : aucun.
- Mesures de l'agent captures (avant retouches, accueil et conformité) : LCP mobile 1,4 s et 1,1 s, CLS ≤ 0,001, aucune violation axe sérieuse.
- Clavier : focus visible et non recouvert sur les 22 premiers arrêts de l'accueil ; menu mobile fermé après navigation.
- Corrigé : descriptions meta (zone, lots), saut h1 vers h3 sur conformité, espaces insécables (intégration dans `astro.config.mjs`).
- WARN restants : « À partir de 55 € HTVA » répété (deux tarifs réels) ; robots.txt et sitemap non vus sous le sous-chemin (le build génère `sitemap-index.xml`).

## Placeholders et données illustratives
- Découpage en quatre lots : convention KYW, dite à l'écran.
- Certifications : aucune au dossier, « à confirmer ».

## Ce qui manque
- Photo détourée du coffret réseau (recadrage rectangulaire aujourd'hui) ; durées et prix par lot ; d'autres avis ; envoi réel du devis.
- Page réalisations lourde (environ 2,7 Mo, images en chargement différé).
- Captures complètes faites sur 2 pages du gabarit seulement ; les autres ont été contrôlées par audit, console et débordement.

## Leçons structurelles
- Animer les seuls `img` en Flip ; les repères et filets mis à l'échelle se déforment.
- Une scène en `sticky` avec palier recalculé au défilement ne rate aucun état lors d'un saut d'ancre.
