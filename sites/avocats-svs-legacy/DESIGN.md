# DESIGN · SVS Avocats · variante legacy

## Picks
**Hallmark · v2.0.0 · variante legacy KYW**
- Redesign : full. Before : page d'attente (`AUDIT.md`). Keeps : une page, logo, couleurs, Lato en corps, coordonnées, trois noms. Files : `src/pages/{index,mentions,404}.astro`.
- Shape : une page, contact en premier (draw Manifesto écarté : aucun manifeste publié). Theme : marque du cabinet (deal Wayfind, Rim, Terrazzo écartés : ils remplaceraient la marque).
- Chrome : barre simple (pilule flottante du draw écartée : 4 liens + téléphone), pied mast. Hero : Counter. Signature : le trait ascendant du logo.
- Sections : hero, matières (index), avocats (trois colonnes inégales), honoraires et aide juridique (duo), contact (duo), mast. Page Mentions.
- Material : typographie (words), aucune photo. Switcher midi/soir, heures libres et photo plein cadre du draw refusés (restaurant, sans objet). Comp : c1 (`comp.md`). Sweep : phase 3.

## Approche
- Empreinte : Heading Figtree 800 | Body Lato 400 | Divider filet | Button rectangle 4 px | Image aucune | Reveal aucun.
- Posture calme. Dérogations : pages Mentions et 404 ajoutées (déontologie § 7) ; matières reprises de l'annuaire AVOCATS.BE ; lien carte ajouté ; second numéro retiré.
- Test miroir : un voisin n'obtiendrait ni le trait du logo ni le comptoir adresse + noms.

## Tokens (`src/styles/tokens.css`)
| Rôle | Valeur |
| --- | --- |
| paper / paper-2 / paper-3 | oklch(100% 0 0) / (96.5% .006 230) / (93% .01 230) |
| ink / ink-2 / muted | oklch(29% .018 230) / (39% .019 230) / (47% .017 230) |
| accent = focus | oklch(48% .19 14), carmin du logo |
| display / body | Figtree 800 / Lato 400, 700 (auto-hébergées) ; corps 17 px |

Figtree s'ajoute à Lato : formes rondes proches des lettres du logo, deux familles (gate 1).

## Composants
- Matières : Index (nom, explication générale, avocat), filets (`layout.md` § 5).
- Avocats : Rows en colonnes, sans portrait ; « spécialiste » pour Me Versailles seul (annuaire).
- Pied : mast (`Colophon.astro`), puis KywFooter. Aucun formulaire (la page d'origine n'en a pas). Aucun horaire (non publié).

## Sur-utilisation
- [x] 1. Audit avant · preuve : `.hallmark/before.txt`
- [x] 2. Deal et draw journalisés · preuve : `.hallmark/log.json` (draw 97aee3)
- [x] 3. Scaffold --brand · preuve : `src/styles/tokens.css`
- [x] 4. Deux comps · preuve : `.hallmark/comps/c1.png`, `c2.png`
- [x] 5. Stamp et critique · preuve : `src/styles/page.css:1`
- [ ] 6. sloplint sans FAIL ni REFLEX (statique) · preuve : sortie ci-dessous dans ETAT.md ; rendu en phase 2
