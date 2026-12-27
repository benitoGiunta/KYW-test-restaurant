export const meta = {
  name: 'portfolio-creation',
  description: 'v5.1 (règles R1-R12, G01-G14 et H01-H11 des retours sur entreprise-generale-v2, -v3 et de la revue complète EG v3, REGLES.md ; décisions du propriétaire dans DECISIONS.md ; contrôle strict et propagation du socle ; anti-slop par gabarit et garde-fou Impeccable des révisions) : crée une collection de N gabarits pour un corps de métier : cadrage, client vérifié, imagerie, collecte, évaluation, directions, socle commun, construction, pages intérieures, planche des heros, jury en trois appels, anti-slop, revue de collection, clôture sans publication',
  whenToUse: 'Lancer avec args = { metier, slug, client: { nom, site, ville } | prospects: { depot, ids } | source_donnees, nb_directions?, phase?, jusqua?, ids?, seuil_strict? } (mode d emploi : agents/portfolio-creation/README.md)',
  phases: [
    { title: 'Préparation', detail: 'DECISIONS.md créé vide s il manque ; copie des données d une autre collection (source_donnees) et inventaire du dossier pour une reprise (haiku low)' },
    { title: 'Cadrage', detail: 'fiche métier : segments, parcours, formulaires, arborescence (opus high)' },
    { title: 'Client', detail: 'choix parmi les prospects (haiku low puis opus high), dossier du client (sonnet medium)' },
    { title: 'Vérification', detail: 'relecture mot à mot, données normalisées, interdits, exemples, segments démontrables (opus high)' },
    { title: 'Imagerie', detail: 'actifs.json : sujet, phase, netteté, largeur max, recadrages (opus high + sharp)' },
    { title: 'Collecte', detail: '4 angles en parallèle (sonnet medium), fusion et lots (haiku low)' },
    { title: 'Évaluation', detail: 'par lot : captures contrôlées par script (sonnet low) puis notation (sonnet high) ; familles (sonnet medium)' },
    { title: 'Directions', detail: 'cahiers avec bloc v3 et champs v4 (signature au premier écran, échelle) (opus xhigh), matrice de diversité et contrat v4 assertés par script, critique (sonnet high), reprise (opus high), 3 tours' },
    { title: 'Socle', detail: '_socle-<slug> dérivé de gabarits/_socle-portfolio v5, blocs branchés (services par catégories, rangée de réalisations, séquence, pages R6, sections maigres masquées, déroulé propre au service, appel final, filtres sur une ligne ; composants communs non recopiés) (sonnet high)' },
    { title: 'Construction', detail: 'par gabarit : structure (sonnet high), signature (opus high)' },
    { title: 'Intérieures', detail: 'pages intérieures (opus high), QA à 0 FAIL de controle-gabarit strict (sonnet medium, 2 essais), propager-socle en lecture' },
    { title: 'Heros', detail: 'planche des heros (script + opus high), corrections des paires trop proches avant tout jury' },
    { title: 'Jury', detail: 'preuves (cahier contre construit, avant/après des interactions) et grille (sonnet medium), critique neuf avec test de lecture en 5 s et beauté du premier écran (sonnet high) et étalon aveugle (sonnet medium), verdict calculé (F1 automatiques R1/R6/R8/R12/G14) ; défauts communs après 3 jurys ; révision ; finition F2' },
    { title: 'Anti-slop', detail: 'par gabarit, après la dernière révision : tics d IA visuels et rédactionnels retirés sans changer la DA, faits vérifiés, Impeccable avant/après en défauts distincts, ANTISLOP.md (sonnet medium), puis contrôle strict à 0 FAIL' },
    { title: 'Collection', detail: 'revue (opus xhigh), révisions finales, rejury jusqu à 0 F0/F1, contrôle final (sonnet medium)' },
    { title: 'Clôture', detail: 'controle-gabarit strict et propager-socle (lecture) sur toute la collection, aperçus, index, BILAN, indicateurs (sonnet medium) ; rend pret_a_publier, ne publie jamais' },
  ],
}

// ---------- Paramètres ----------
const A = args || {}
if (!A.metier || !A.slug) throw new Error('args.metier et args.slug sont obligatoires')
const ROOT = A.racine || '/home/user/KYW-test-restaurant'
const PKG = `${ROOT}/agents/portfolio-creation`
const S = A.slug
const DATA = `data/portfolio-${S}`
const P = {
  metier: A.metier, slug: S, client: A.client || null, prospects: A.prospects || null,
  source_donnees: A.source_donnees || null,
  nb_directions: A.nb_directions || 15,
  quota_independants: A.quota_independants ?? 0.2,
  cible_collecte: A.cible_collecte || 140,
  seuil_reference: A.seuil_reference || 7.5,
  seuil_strict: A.seuil_strict || 7.2,
  f2_max: A.f2_max ?? 2,
  passes_max: A.passes_max || 3,
  tours_directions: A.tours_directions || 3,
  modele_critique: A.modele_critique || 'sonnet',
  publier: !!A.publier,
}
if (A.seuil_jury) log(`args.seuil_jury (${A.seuil_jury}) est ignoré depuis la v2 : le verdict se calcule sur la note stricte (seuil_strict ${P.seuil_strict})`)
if (P.publier) log('args.publier est ignoré depuis la v2 : la clôture rend pret_a_publier, la session mère lance scripts/publier.sh')

const ORDRE = ['cadrage', 'client', 'verification', 'imagerie', 'collecte', 'evaluation', 'directions', 'socle', 'construction', 'interieures', 'heros', 'jury', 'antislop', 'collection', 'cloture']
const DEPART = ORDRE.indexOf(A.phase || 'cadrage')
if (DEPART < 0) throw new Error(`phase inconnue : ${A.phase} (phases : ${ORDRE.join(', ')})`)
const FIN = ORDRE.indexOf(A.jusqua || 'cloture')
if (FIN < 0) throw new Error(`jusqua inconnu : ${A.jusqua}`)
if (FIN < DEPART) throw new Error(`jusqua (${A.jusqua}) précède phase (${A.phase})`)
const dansPlage = (etape) => ORDRE.indexOf(etape) >= DEPART && ORDRE.indexOf(etape) <= FIN
if (dansPlage('client') && !P.client && !P.prospects && !P.source_donnees) throw new Error('args.client, args.prospects ou args.source_donnees est obligatoire quand la phase « client » est exécutée')

// Ports dérivés du slug (deux collections en parallèle sans collision) : 40 ports par collection, 2 par gabarit.
const HASH = [...S].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 1000003, 7)
const PORT0 = A.port_base || 4600 + (HASH % 60) * 40
let ids = A.ids || null
const PORT = (id) => PORT0 + 2 * Math.max(0, (ids || []).indexOf(id))
const PORT_COLLECTION = PORT0 + 36

// Leçons par rôle (G20) : chaque appel de rôle lit agents/lecons/portfolio-<rôle>.md.
const LECON = {
  '00-cadrage': 'cadrage', '01a-choix-client': 'client-reference', '01-client-reference': 'client-reference',
  '01b-verification-donnees': 'verification', '01c-imagerie': 'imagerie', '02-collecte': 'collecte',
  '03-evaluation': 'evaluation', '04-directions': 'directions', '05-critique-directions': 'critique-directions',
  '05b-socle': 'socle', '06-gabarit': 'gabarit', '06b-pages-interieures': 'gabarit', '07-jury': 'jury',
  '07b-defauts-communs': 'socle', '08-revision': 'revision', '06c-anti-slop': 'anti-slop', '09-revue-collection': 'revue-collection',
  '09b-planche-heros': 'revue-collection', '10-cloture': 'cloture',
}

// Compteur d'appels (indicateurs de coût, G20).
let NB_AGENTS = 0
const ag = (prompt, opts) => { NB_AGENTS++; return agent(prompt, opts) }

// ---------- Socle commun des prompts ----------
const commun = () => `Tu travailles dans le dépôt ${ROOT} (cd ${ROOT} avant toute commande), en français, sans poser de question.
Si ${ROOT}/agents/sobriete.md existe, ses règles s'appliquent (sorties longues via scripts/q.sh, lectures ≤ 80 lignes, aucune attente > 5 min, plafond de réponses du rôle puis ETAT.md).
Le hook du dépôt refuse, sans le préfixe « scripts/q.sh <nom-court> », toute commande node ou python3 sur un fichier de scripts/ (y compris .claude/skills/*/scripts/), pnpm, npx, playwright et curl : préfixe-les toujours, y compris dans un script que tu écris. Nom de journal propre : « ${S}-<étiquette> » (jamais « build » seul). Chromium est préinstallé : jamais « playwright install » ; un script Playwright maison importe launch de .claude/skills/awwwards/scripts/browser.mjs.
Serveur local : scripts/serve-gabarit.sh <port> (sert dist/ à la racine, PID dans .serve-<port>.pid) et scripts/serve-gabarit.sh stop <port> en fin ; n'arrête jamais un serveur que tu n'as pas lancé. Fichiers temporaires : un sous-dossier propre à ton appel (<scratchpad>/${S}-<étiquette>/), jamais la racine du scratchpad.
Si WebFetch n'est pas dans tes outils, lis une page par « scripts/q.sh web-<nom> curl -sL --max-time 20 <url> » puis grep dans .logs/. Ne commite pas (sauf rôle clôture). Ne lance jamais scripts/publier.sh.
Paramètres du run : ${JSON.stringify(P)}. Données du métier : ${DATA}/.`
const socle = (role, extra = '') => `${commun()}
Rôle : lis ${PKG}/roles/${role}.md et applique-le ; vocabulaire commun : ${PKG}/taxonomie.md (quand ton rôle le cite) ; règles de lecture opposables (R1 à R12, G01 à G14 avec G05 refusée, H01 à H11 de la revue complète EG v3) : ${PKG}/REGLES.md (quand ton rôle le cite) ; décisions du propriétaire : ${DATA}/DECISIONS.md (lis-le si ton rôle construit, révise ou juge : elles priment, une correction ne les défait jamais). Contrôle : controle-gabarit.mjs en mode strict (jamais --souple) ; une correction n'est faite qu'avec une preuve mesurée ou une capture du build (H01) ; un composant commun du socle ne se modifie pas dans un gabarit sans la marque « habillage local » (H02). Lis aussi ${ROOT}/agents/lecons/portfolio-${LECON[role] || role}.md s'il existe (pièges connus du rôle).
${extra}`

// ---------- Schémas ----------
const OBJ = (properties, required) => ({ type: 'object', properties, required: required || Object.keys(properties) })
const STR = { type: 'string' }
const INT = { type: 'integer' }
const NUM = { type: 'number' }
const BOOL = { type: 'boolean' }
const ARR = (items) => ({ type: 'array', items })
const SCH_SIMPLE = OBJ({ ok: BOOL, resume: STR })
const SCH_INVENTAIRE = OBJ({ fiche: BOOL, client: BOOL, verification: BOOL, actifs: BOOL, collecte: BOOL, nb_lots: INT, evals_complets: BOOL, familles: BOOL, directions: ARR(STR), socle: BOOL, gabarits: ARR(STR) })
const SCH_CADRAGE = OBJ({ segments: ARR(STR), parcours_essentiels: ARR(STR), resume: STR })
const SCH_CHOIX = OBJ({ bce: STR, nom: STR, site: STR, ville: STR, remplacants: ARR({ type: 'object' }) })
const SCH_VERIF = OBJ({ ok: BOOL, corrections: INT, retraits: INT, interdits: INT, segments_demontrables: ARR(STR), segments_non_demontrables: ARR(STR), resume: STR })
const SCH_IMAGERIE = OBJ({ ok: BOOL, nb_actifs: INT, exclus_grand_format: INT, recadrages: INT, portraits: INT, resume: STR })
const SCH_COLLECTE = OBJ({ angle: STR, nb_sites: INT, resume: STR })
const SCH_FUSION = OBJ({ total: INT, nb_lots: { type: 'integer', description: 'nombre de fichiers lots/lot-<n>.json écrits (numérotés de 1 à nb_lots)' }, part_independants: { type: 'number', description: 'fraction entre 0 et 1' } })
const SCH_EVAL = OBJ({ lot: INT, evalues: INT, inaccessibles: INT, au_dessus_seuil: INT })
const SCH_FAMILLES = OBJ({ nb_familles: INT, au_dessus_seuil: INT, resume: STR })
const SCH_DIRECTIONS = OBJ({ ids: ARR(STR), matrice_ok: BOOL, resume: STR })
const SCH_CRITIQUE_DIR = OBJ({ verdict: { type: 'string', enum: ['OK', 'A_REPRENDRE'] }, a_reprendre: ARR(STR), resume: STR })
const SCH_BUILD = OBJ({ build_ok: BOOL, reste: STR })
const SCH_QA = OBJ({ build_ok: BOOL, fails: INT, warns: INT, resume: STR })
const CORR = ARR(OBJ({ niveau: { type: 'string', enum: ['F0', 'F1', 'F2', 'F3'] }, nature: { type: 'string', enum: ['design', 'creativite', 'usabilite', 'contenu', 'technique'] }, quoi: STR }))
const SCH_PREUVES = OBJ({ build_ok: BOOL, controle_fail: INT, controle_warn: INT, dossier: STR, signature_image_fixe: { type: 'string', enum: ['tenue', 'partielle', 'non_tenue'] }, corrections: CORR, resume: STR })
const NOTES = OBJ({ design: NUM, usabilite: NUM, creativite: NUM, contenu: NUM })
// v3 : test de lecture en 5 s (R12) et grille des retours sur entreprise-generale-v2 ; v4 : beauté et structure du premier écran (G14). Le workflow en tire des F1.
const OK_DEFAUT = { type: 'string', enum: ['ok', 'defaut'] }
const LECTURE_5S = OBJ({ que_fait: STR, services: STR, contact: STR, effort: { type: 'array', items: { type: 'string', enum: ['que_fait', 'services', 'contact'] }, description: 'questions dont la réponse a demandé un effort (vide si les trois se lisent en 5 s)' } })
const GRILLE = OBJ({ services_visibles: OK_DEFAUT, hierarchie: OK_DEFAUT, interaction_utile: OK_DEFAUT, pages_structurees: OK_DEFAUT, finition_pro: OK_DEFAUT, segment_equilibre: OK_DEFAUT, beaute_premier_ecran: OK_DEFAUT })
const SCH_CRITIQUE = OBJ({ idee: STR, lecture_5s: LECTURE_5S, grille: GRILLE, notes: NOTES, corrections: CORR })
const SCH_ETALON = OBJ({ site_1: OBJ({ design: NUM, creativite: NUM }), site_2: OBJ({ design: NUM, creativite: NUM }) })
const SCH_REVISION = OBJ({ build_ok: BOOL, faites: INT, non_faites: INT, controle_fail: INT, amendements: ARR(STR) })
// v5.1 : mesure Impeccable en défauts distincts (scripts/impeccable-distincts.mjs), avant et après la passe anti-slop.
const MESURE_IMP = OBJ({ total: INT, slop: INT, distincts: INT })
const SCH_ANTISLOP = OBJ({ avant: MESURE_IMP, apres: MESURE_IMP, textes_reecrits: INT, controle_fail: INT, resume: STR })
const SCH_DEFAUTS = OBJ({ defauts: ARR(STR), socle_corrige: BOOL, gabarits_patches: ARR(STR), resume: STR })
const SCH_HEROS = OBJ({ paires: ARR(OBJ({ a: STR, b: STR, bouge: STR, quoi: STR })), resume: STR })
const SCH_COLLECTION = OBJ({ verdict: { type: 'string', enum: ['PRETE', 'A_REVISER'] }, cibles: ARR(OBJ({ id: STR, corrections: CORR })), defauts_communs: ARR(STR) })
const SCH_CONTROLE = OBJ({ verifies: ARR(STR), restants: ARR(STR), resume: STR })
const SCH_CTL_COLLECTION = OBJ({ resultats: ARR(OBJ({ id: STR, fails: INT, warns: INT })), resume: STR })
const SCH_CLOTURE = OBJ({ pret_a_publier: BOOL, commit: STR, bilan: STR, resume: STR })

// La revue renvoie parfois « <slug>-d01 » ou « d01-nom » : ramener chaque nom à l'id de direction.
const norm = (x) => (ids || []).find((i) => x === i || x === `${S}-${i}` || x.endsWith(`-${i}`) || x.startsWith(`${i}-`) || i.startsWith(`${x}-`))
const G = (id) => `gabarits/${S}-${id}/`

// Modèle de la révision selon la nature des corrections : opus high si design ou créativité visés (F0-F2), sinon sonnet medium.
const modeleRevision = (corrections) => {
  const lourd = (corrections || []).some((c) => ['F0', 'F1', 'F2'].includes(c.niveau) && ['design', 'creativite'].includes(c.nature))
  return lourd ? { model: 'opus', effort: 'high' } : { model: 'sonnet', effort: 'medium' }
}

const bilan = { slug: S, ports: { base: PORT0 } }

// ---------- Préparation : copie depuis une autre collection, inventaire pour les reprises ----------
let inv = null
// Vérification (1b) et imagerie (1c) : leurs sorties se reprennent de la collection source seulement si ces phases ne tournent pas.
const VERIF = ['client/VERIFICATION.md', 'client/exemples.json', 'client/interdits.txt', 'client/a-demander-au-client.md']
const IMAGES = ['client/actifs.json', 'client/IMAGERIE.md']
const COPIE_VERIF = [...(dansPlage('verification') ? [] : VERIF), ...(dansPlage('imagerie') ? [] : IMAGES)]
const EXCLU_VERIF = [...(dansPlage('verification') ? VERIF : []), ...(dansPlage('imagerie') ? IMAGES : [])]
// v5 : fichier des décisions du propriétaire, créé vide s'il n'existe pas (jamais écrasé) ; lu par la construction, la révision et le jury.
phase('Préparation')
await ag(`${commun()}
Agent mécanique. Si ${DATA}/DECISIONS.md n'existe pas : mkdir -p ${DATA} puis crée-le avec exactement ces lignes (sinon ne touche à rien) :
# Décisions du propriétaire : collection ${S}
Fichier lu par tous les rôles de construction, de révision et de jury (agents/portfolio-creation/REGLES.md, « Décisions du propriétaire »). Une révision ne défait jamais ce qu'il contient.
Format : une puce par décision, datée, avec le gabarit visé (ou « toute la collection ») et la décision exacte du propriétaire.

## Décisions
(aucune pour l'instant)
Puis réponds ok. Une seule commande Bash. Au plus 2 réponses.`,
  { label: 'decisions', phase: 'Préparation', schema: SCH_SIMPLE, model: 'haiku', effort: 'low' })
if (P.source_donnees || DEPART > 0) {
  if (P.source_donnees) {
    await ag(`${commun()}
Agent mécanique. Prépare ${DATA}/ à partir de data/portfolio-${P.source_donnees}/ SANS rien écraser : copie (cp -rn) fiche-metier.json, FICHE-METIER.md, client/ (dossier.md, donnees.json, donnees-brut.json, photos/ avec photos/recadrages/, site-actuel/, choix.json, CHOIX.md, CANDIDATS.md${COPIE_VERIF.length ? ', ' + COPIE_VERIF.join(', ') : ''}), collecte-*.json, sites.json, lots/, eval-*.json, familles.json, FAMILLES.md ; pour captures/, un lien symbolique relatif vers la cible finale des captures de la source (si data/portfolio-${P.source_donnees}/captures est déjà un lien, suis-le avec readlink -f ; ln -s ../<dossier cible> ${DATA}/captures) s'il n'existe pas, puis vérifie que ls ${DATA}/captures/ liste des dossiers. Ne copie JAMAIS ${['directions.json', 'DIRECTIONS.md', 'matrice-diversite.json', 'CRITIQUE-DIRECTIONS.md', 'heros/', 'DEFAUTS-COMMUNS.md', 'REVUE-COLLECTION.md', 'BILAN.md', ...EXCLU_VERIF].join(', ')}. Puis fixe le champ slug de ${DATA}/fiche-metier.json à « ${S} » (jq, fichier temporaire puis mv). Écris ${DATA}/ORIGINE.md (une ligne : source, liste des éléments copiés). Au plus 8 réponses.`,
    { label: 'preparation', phase: 'Préparation', model: 'haiku', effort: 'low' })
  }
  inv = await ag(`${commun()}
Agent mécanique, lecture seule. Inventaire de ${DATA}/ et des gabarits : fiche = fiche-metier.json existe ; client = client/donnees.json existe ; verification = client/VERIFICATION.md existe ; actifs = client/actifs.json existe ; collecte = sites.json existe ; nb_lots = nombre de lots/lot-<n>.json ; evals_complets = un eval-<n>.json pour chaque lot ; familles = familles.json existe ; directions = liste des id de directions.json (jq -r '.directions[].id', vide si absent) ; socle = gabarits/_socle-${S}/package.json existe ; gabarits = noms des dossiers gabarits/${S}-*/ (sans le préfixe « ${S}- »). Une seule commande Bash. Au plus 3 réponses.`,
    { label: 'inventaire', phase: 'Préparation', schema: SCH_INVENTAIRE, model: 'haiku', effort: 'low' })
  bilan.inventaire = inv
  // Départ après la vérification ou l'imagerie : leurs sorties doivent être là (sinon les directions liraient des données brutes).
  const manquants = [!dansPlage('verification') && dansPlage('directions') && !inv?.verification && 'client/VERIFICATION.md', !dansPlage('imagerie') && dansPlage('directions') && !inv?.actifs && 'client/actifs.json', !dansPlage('evaluation') && dansPlage('directions') && !inv?.familles && 'familles.json'].filter(Boolean)
  if (inv && manquants.length) throw new Error(`départ à la phase « ${A.phase} » : ${manquants.join(', ')} absent(s) de ${DATA}/ (copier depuis source_donnees ou partir d'une phase antérieure)`)
}
// Une étape réutilisable est sautée si ses sorties existent et qu'elle n'est pas la phase de départ demandée.
const REUTILISABLE = { client: () => inv?.client, collecte: () => inv?.collecte && inv?.nb_lots > 0, evaluation: () => inv?.evals_complets && inv?.familles }
const faire = (etape) => {
  if (!dansPlage(etape)) return false
  if (REUTILISABLE[etape] && ORDRE.indexOf(etape) !== DEPART && REUTILISABLE[etape]()) { log(`${etape} : sorties présentes dans ${DATA}/, réutilisées`); return false }
  return true
}

// ---------- 0. Cadrage ----------
if (faire('cadrage')) {
  phase('Cadrage')
  bilan.cadrage = await ag(socle('00-cadrage'), { label: 'cadrage', phase: 'Cadrage', schema: SCH_CADRAGE, model: 'opus', effort: 'high' })
  log(`Cadrage : ${bilan.cadrage?.segments?.length ?? '?'} segments ; parcours essentiels ${bilan.cadrage?.parcours_essentiels?.join(', ')}`)
}

// ---------- 1. Client de référence ----------
if (faire('client')) {
  phase('Client')
  if (!P.client && P.prospects) {
    await ag(socle('01a-choix-client', `Fais UNIQUEMENT la partie A (présélection et captures) de ton rôle. Prospects : ${JSON.stringify(P.prospects)}. Au plus 30 réponses.`),
      { label: 'choix-client:captures', phase: 'Client', model: 'haiku', effort: 'low' })
    const choix = await ag(socle('01a-choix-client', `Fais UNIQUEMENT la partie B (choix) de ton rôle ; la partie A est faite (${DATA}/client/CANDIDATS.md).`),
      { label: 'choix-client', phase: 'Client', schema: SCH_CHOIX, model: 'opus', effort: 'high' })
    P.client = choix ? { nom: choix.nom, site: choix.site, ville: choix.ville, bce: choix.bce } : null
    bilan.choix_client = choix
    if (!P.client) throw new Error('choix du client de référence impossible : voir client/CANDIDATS.md')
    log(`Client de référence choisi : ${choix.nom} (${choix.site})`)
  }
  bilan.client = await ag(socle('01-client-reference', `Client de référence : ${JSON.stringify(P.client)}.`), { label: 'client-reference', phase: 'Client', schema: SCH_SIMPLE, model: 'sonnet', effort: 'medium' })
}

// ---------- 1b. Vérification et normalisation des données (G04, G01, G03) ----------
if (faire('verification')) {
  phase('Vérification')
  bilan.verification = await ag(socle('01b-verification-donnees'), { label: 'verification', phase: 'Vérification', schema: SCH_VERIF, model: 'opus', effort: 'high' })
  if (!bilan.verification) throw new Error('étape 01b (vérification des données) sans réponse : reprendre le run (resumeFromRunId) une fois la cause levée')
  log(`Vérification : ${bilan.verification?.corrections ?? '?'} corrections, ${bilan.verification?.retraits ?? '?'} retraits, ${bilan.verification?.interdits ?? '?'} interdits ; segments non démontrables : ${(bilan.verification?.segments_non_demontrables || []).join(', ') || 'aucun'}`)
}

// ---------- 1c. Imagerie (G08, G23) ----------
if (faire('imagerie')) {
  phase('Imagerie')
  bilan.imagerie = await ag(socle('01c-imagerie'), { label: 'imagerie', phase: 'Imagerie', schema: SCH_IMAGERIE, model: 'opus', effort: 'high' })
  if (!bilan.imagerie) throw new Error('étape 01c (imagerie) sans réponse : reprendre le run (resumeFromRunId) une fois la cause levée')
  log(`Imagerie : ${bilan.imagerie?.nb_actifs ?? '?'} actifs, ${bilan.imagerie?.exclus_grand_format ?? '?'} exclus du grand format, ${bilan.imagerie?.portraits ?? '?'} portraits`)
}

// ---------- 2. Collecte (4 angles en parallèle ; barrière justifiée : la fusion dédoublonne tout) ----------
let lots = A.lots || (inv?.nb_lots ? Array.from({ length: inv.nb_lots }, (_, i) => i + 1) : null)
if (faire('collecte')) {
  phase('Collecte')
  const qD = P.quota_independants
  const parts = { A: 0.3, B: 0.25, C: 0.25, D: qD }
  const collectes = await parallel(['A', 'B', 'C', 'D'].map((x) => () => ag(socle('02-collecte', `Ton angle : ${x}. Cible : ${Math.round(P.cible_collecte * parts[x])} sites. Écris ${DATA}/collecte-${x}.json.`),
    { label: `collecte:${x}`, phase: 'Collecte', schema: SCH_COLLECTE, model: 'sonnet', effort: 'medium' })))
  bilan.collecte = collectes.filter(Boolean)
  const fusion = await ag(`${commun()}
Agent mécanique. Fusionne ${DATA}/collecte-{A,B,C,D}.json en ${DATA}/sites.json : dédoublonne par domaine (garde l'entrée la plus riche, angles cumulés), écarte les URL vides. Si les indépendants (angle D seul) dépassent ${Math.round(qD * 100)} % du total, retire les derniers de collecte-D.json jusqu'au quota. Ajoute un champ slug (domaine sans www ni TLD, minuscules, tirets). Découpe en lots de 15 sites, en mélangeant les angles : ${DATA}/lots/lot-<n>.json (n à partir de 1). Script Python court écrit dans ton sous-dossier du scratchpad ; n'imprime que des totaux. Au plus 10 réponses.`,
    { label: 'fusion', phase: 'Collecte', schema: SCH_FUSION, model: 'haiku', effort: 'low' })
  lots = Array.from({ length: fusion?.nb_lots || 0 }, (_, i) => i + 1)
  log(`Collecte : ${fusion?.total ?? '?'} sites uniques, ${lots.length} lots, indépendants ${Math.round((fusion?.part_independants > 1 ? fusion.part_independants / 100 : fusion?.part_independants ?? 0) * 100)} %`)
}

// ---------- 3. Évaluation (pipeline par lot : captures contrôlées puis notation) ----------
if (faire('evaluation')) {
  phase('Évaluation')
  if (!lots || !lots.length) throw new Error('aucun lot : relancer depuis la collecte ou passer args.lots')
  bilan.evaluation = (await pipeline(lots,
    (_, n) => ag(`${commun()}
Captures des sites de référence du lot ${n}. Pour chaque site de ${DATA}/lots/lot-${n}.json, si ${DATA}/captures/<slug>/desktop-haut.png n'existe pas : scripts/q.sh cap-${S}-${n} node scripts/capture-site.mjs <url> ${DATA}/captures/<slug> --frames 6 --timeout 60000 (en série), toujours avec --clic "Accepter" --clic "Tout accepter" --clic "Accept all" --clic "J'accepte" --supprimer "#CybotCookiebotDialog" --supprimer "[id*=cookie]" --supprimer "[class*=cookie]" --supprimer "[class*=consent]" --supprimer ".cky-overlay" --supprimer "#usercentrics-root" --supprimer "#tarteaucitronRoot".
Contrôle par script, pas à l'œil : un script Python (PIL) de ton sous-dossier calcule pour desktop-haut.png, desktop-frame-*.png et mobile-haut.png l'écart type des pixels et la part de la couleur dominante ; une vue est « vide » si l'écart type < 8, « voilée » si une couleur sombre uniforme couvre > 60 % ou si page.html contient un calque de consentement visible. Pour chaque vue vide ou voilée : recapture une fois (sélecteur du bandeau trouvé dans page.html, --timeout 90000), puis regarde la planche du site (scripts/q.sh planche-${S}-${n} python3 scripts/planche.py <dossier>/planche.png <images…>, sans option) pour confirmer. Aucun site du lot ne manque au résumé. Écris ${DATA}/captures/RESUME-lot-${n}.md : un site par ligne, slug, ok ou inaccessible (cause en 5 mots), mesures du script. Au plus 40 réponses.`,
      { label: `captures-lot:${n}`, phase: 'Évaluation', model: 'sonnet', effort: 'low' }),
    (_, n) => ag(socle('03-evaluation', `Lot : ${n}. Seuil de référence : ${P.seuil_reference}. Écris ${DATA}/eval-${n}.json (s'il existe déjà et couvre tout le lot, vérifie-le et rends-le sans refaire). Si ${DATA}/lots/lot-${n}.json n'existe pas, rends evalues 0 sans rien chercher.`),
      { label: `evaluation:${n}`, phase: 'Évaluation', schema: SCH_EVAL, model: 'sonnet', effort: 'high' }),
  )).filter(Boolean)
  const familles = await ag(`${commun()}
Lis ${PKG}/taxonomie.md (section « Code de famille »). Calcule par script Python (n'imprime que des totaux) les familles à partir de ${DATA}/eval-*.json (sites accessibles) selon la règle de la taxonomie : lien = au moins 3 codes communs parmi P, T, M, I (S ne crée pas de lien à lui seul) ; une famille = composante connexe ; toute composante de plus de 25 % des sites est scindée par le script (par P, puis par I) jusqu'à passer sous le seuil. Écris ${DATA}/familles.json : [{code (majoritaire), membres: [{slug, url, total, angle, segment, libelle}] triés par total, moyenne, meilleure, libelles, segments, parcours (codes V), nb_au_dessus_seuil (total ≥ ${P.seuil_reference})}] trié par meilleure note. Relis les 10 premières familles sur une planche des desktop-haut de 4 membres ; une fusion ou scission manuelle se note dans ${DATA}/FAMILLES.md avec sa raison. Au plus 20 réponses.`,
    { label: 'familles', phase: 'Évaluation', schema: SCH_FAMILLES, model: 'sonnet', effort: 'medium' })
  bilan.familles = familles
  log(`Évaluation : ${bilan.evaluation.reduce((s, e) => s + (e.evalues || 0), 0)} sites notés ; ${familles?.nb_familles ?? '?'} familles ; ${familles?.au_dessus_seuil ?? '?'} sites ≥ ${P.seuil_reference}`)
}

// ---------- 4. Directions : création, critique adversariale, reprise (3 tours) ----------
if (faire('directions')) {
  phase('Directions')
  const reprise = (liste, tour) => ag(socle('04-directions', `RÉVISION : reprends seulement les directions ${liste.join(', ')} selon ${DATA}/CRITIQUE-DIRECTIONS.md (verdicts A_REPRENDRE et A_REMPLACER, et réserves des OK qui les concernent), puis la matrice de diversité (script) et DIRECTIONS.md. Garde les ids des directions inchangées. Rends dans ids la liste COMPLÈTE des ${P.nb_directions} directions de directions.json.`),
    { label: `reprise-directions:${tour}`, phase: 'Directions', schema: SCH_DIRECTIONS, model: 'opus', effort: 'high' })
  let tous
  let tour0 = 1
  if (A.reprendre?.length) {
    if (!(A.ids?.length || inv?.directions?.length)) throw new Error('args.reprendre exige la liste complète des directions (args.ids ou directions.json)')
    tous = [...(A.ids?.length ? A.ids : inv.directions)]
    tour0 = A.tour_depart || 2
    const rep = await reprise(A.reprendre, tour0 - 1)
    for (const id of rep?.ids || []) if (!tous.includes(id)) tous.push(id)
  } else {
    const dir = await ag(socle('04-directions', `Nombre de directions : ${P.nb_directions}. Contrat v4 : "version": "v4" en tête de directions.json et un bloc v3 par cahier avec ses champs v4 (signature.premier_ecran, echelle ; règles R1 à R12 et G01 à G14 de ${PKG}/REGLES.md) ; la matrice le vérifie.`), { label: 'directions', phase: 'Directions', schema: SCH_DIRECTIONS, model: 'opus', effort: 'xhigh' })
    if (!dir?.ids?.length) throw new Error('étape 04 (directions) sans réponse : reprendre le run (resumeFromRunId) une fois la cause levée')
    tous = dir.ids
    if (dir && !dir.matrice_ok) log('Directions : la matrice de diversité n\'est pas encore à 0 FAIL (la critique la reprendra)')
  }
  for (let tour = tour0; tour < tour0 + P.tours_directions; tour++) {
    const crit = await ag(socle('05-critique-directions', `Tour de critique ${tour}. Écris ${DATA}/CRITIQUE-DIRECTIONS.md (remplace l'éventuel tour précédent, garde son verdict en une ligne d'historique).`),
      { label: `critique-directions:${tour}`, phase: 'Directions', schema: SCH_CRITIQUE_DIR, model: 'sonnet', effort: 'high' })
    log(`Critique des directions (tour ${tour}) : ${crit?.verdict} ; à reprendre : ${(crit?.a_reprendre || []).join(', ') || 'aucune'}`)
    if (!crit) throw new Error(`critique des directions (tour ${tour}) sans réponse : reprendre le run (resumeFromRunId)`)
    bilan.critique_directions = { tour, verdict: crit?.verdict, a_reprendre: crit?.a_reprendre || [] }
    if (!crit || crit.verdict === 'OK' || !crit.a_reprendre?.length) break
    if (tour === tour0 + P.tours_directions - 1) { log(`Directions encore contestées après le tour ${tour} : ${crit.a_reprendre.join(', ')} (voir CRITIQUE-DIRECTIONS.md ; relancer avec reprendre et tour_depart)`); break }
    const rep = await reprise(crit.a_reprendre, tour)
    for (const id of rep?.ids || []) if (!tous.includes(id)) tous.push(id)
  }
  ids = tous
  bilan.directions = ids
}
if (FIN < ORDRE.indexOf('socle')) return bilan
if (!ids?.length && inv?.directions?.length) ids = inv.directions
if (FIN >= ORDRE.indexOf('construction') && !ids?.length) throw new Error('aucune direction : relancer depuis « directions » ou passer args.ids')

// ---------- 5. Socle du métier (dérivé du socle commun) ----------
if (faire('socle')) {
  phase('Socle')
  bilan.socle = await ag(socle('05b-socle'), { label: 'socle', phase: 'Socle', schema: OBJ({ build_ok: BOOL, pages: ARR(STR), resume: STR }), model: 'sonnet', effort: 'high' })
  if (!bilan.socle?.build_ok) throw new Error(`socle gabarits/_socle-${S}/ non construit : ${bilan.socle?.resume ?? 'agent sans réponse'}`)
}

// ---------- 6. Construction et 6b pages intérieures (pipeline par gabarit, sans barrière) ----------
const qa = async (id, phaseName, etape, extra = '') => {
  let r = null
  for (let essai = 1; essai <= 2; essai++) {
    r = await ag(socle('06-gabarit', `PHASE 3 (QA) du gabarit ${id} (${G(id)}), essai ${essai}/2, étape ${etape}. Port : ${PORT(id)}. Lis ETAT.md. capture-gabarit puis controle-gabarit (--json ${G(id)}qa/controle-${etape}.json) ; corrige jusqu'à 0 FAIL en mode strict (jamais --souple), chaque correction prouvée (mesure ou capture du build). Écris ou mets à jour FICHE.md, RAPPORT.md et apercu.png.${extra ? ` ${extra}` : ''}`),
      { label: `qa-${etape}${essai > 1 ? '-bis' : ''}:${id}`, phase: phaseName, schema: SCH_QA, model: 'sonnet', effort: 'medium' })
    if (r && r.build_ok && r.fails === 0) break
  }
  if (!r || r.fails > 0) log(`${id} : controle-gabarit encore à ${r?.fails ?? '?'} FAIL après 2 essais de QA (${etape})`)
  return r
}
// v5 (H02) : état des copies des composants communs (lecture seule) ; le rapport va dans ${DATA}/propagation-<etape>.json.
const propagationLecture = (etape, phaseName) => ag(`${commun()}
Agent d'exécution, lecture seule. Lance : scripts/q.sh ${S}-propager-${etape} node scripts/propager-socle.mjs ${S} --json ${DATA}/propagation-${etape}.json (jamais --appliquer). Rends dans resume, en une ligne par composant commun, les gabarits dont la copie est « ancienne » ou « divergente » (non marquée habillage local). Au plus 3 réponses.`,
  { label: `propager-${etape}`, phase: phaseName, schema: SCH_SIMPLE, model: 'haiku', effort: 'low' })
const etapes = []
if (faire('construction')) {
  etapes.push(
    async (_, id) => {
      const r = await ag(socle('06-gabarit', `PHASE 1 (structure et contenu) du gabarit ${id} (${G(id)}). Pas d'animation avancée. Termine par ETAT.md.`),
        { label: `structure:${id}`, phase: 'Construction', schema: SCH_BUILD, model: 'sonnet', effort: 'high' })
      if (!r) throw new Error(`structure ${id} sans réponse`)
      return r
    },
    (_, id) => ag(socle('06-gabarit', `PHASE 2 (signature, art direction, mouvement) du gabarit ${id} (${G(id)}). Lis ETAT.md et DESIGN.md d'abord ; ne refais pas la phase 1. Port pour une capture ciblée : ${PORT(id)}. Mets ETAT.md à jour.`),
      { label: `signature:${id}`, phase: 'Construction', schema: SCH_BUILD, model: 'opus', effort: 'high' }),
  )
}
if (faire('interieures')) {
  etapes.push(
    (_, id) => ag(socle('06b-pages-interieures', `Gabarit ${id} (${G(id)}). Port : ${PORT(id)}. Lis ETAT.md, DESIGN.md et le champ pages_interieures du cahier. Mets ETAT.md à jour.`),
      { label: `interieures:${id}`, phase: 'Intérieures', schema: SCH_BUILD, model: 'opus', effort: 'high' }),
    (_, id) => qa(id, 'Intérieures', 'build'),
  )
}
if (etapes.length) {
  phase(faire('construction') ? 'Construction' : 'Intérieures')
  const res = await pipeline(ids, ...etapes)
  bilan.construction = ids.map((id, i) => ({ id, qa_fails: res[i]?.fails ?? null, ok: !!res[i] }))
  const perdus = bilan.construction.filter((c) => !c.ok).map((c) => c.id)
  if (perdus.length) log(`Construction : gabarits sans résultat (${perdus.join(', ')}) : à reprendre avec phase « construction » et ids`)
  const prop = await propagationLecture('construction', faire('construction') ? 'Construction' : 'Intérieures')
  bilan.propagation_construction = prop?.resume ?? null
  if (prop?.resume) log(`Propagation du socle (lecture, fin de construction) : ${prop.resume.slice(0, 300)}`)
}

// ---------- 6c. Planche des heros : diversité vue avant tout jury (G09) ----------
if (faire('heros')) {
  phase('Heros')
  const lecture = (tour) => ag(socle('09b-planche-heros', `Tour ${tour}. Port : ${PORT_COLLECTION}. Dossier : ${DATA}/heros/tour-${tour}/. Gabarits : ${ids.join(', ')}.`),
    { label: `planche-heros:${tour}`, phase: 'Heros', schema: SCH_HEROS, model: 'opus', effort: 'high' })
  let h = await lecture(1)
  const bougent = [...new Set((h?.paires || []).map((p) => norm(p.bouge)).filter(Boolean))]
  if (bougent.length) {
    log(`Planche des heros : ${h.paires.length} paires trop proches ; à corriger : ${bougent.join(', ')}`)
    await pipeline(bougent,
      (_, id) => ag(socle('08-revision', `CORRECTION DE DIVERSITÉ du gabarit ${G(id)} : paires de ${DATA}/heros/tour-1/HEROS.md qui le désignent (${JSON.stringify(h.paires.filter((p) => norm(p.bouge) === id))}). Change ce que la planche dit (fond perçu, accent, photo ou chantier d'ouverture, type de heros), dans le système du gabarit et sans sortir de la matrice de directions.json (mets à jour la matrice du cahier si elle change, puis relance agents/portfolio-creation/outils/matrice-diversite.py). Port : ${PORT(id)}. Écris REVISION-heros.md.`),
        { label: `diversite:${id}`, phase: 'Heros', schema: SCH_REVISION, model: 'opus', effort: 'high' }),
      (_, id) => qa(id, 'Heros', 'heros'),
    )
    h = await lecture(2)
    if (h?.paires?.length) log(`Planche des heros (tour 2) : paires encore proches : ${h.paires.map((p) => `${p.a}/${p.b}`).join(', ')} (la revue de collection les reprendra)`)
  }
  bilan.heros = { paires_restantes: (h?.paires || []).map((p) => `${p.a}/${p.b}`) }
}

// ---------- 7. Jury en trois appels : preuves, critique neuf, verdict calculé (G06) ----------
const strict = (n) => Math.round((0.4 * (n?.design || 0) + 0.3 * (n?.usabilite || 0) + 0.2 * (n?.creativite || 0) + 0.1 * (n?.contenu || 0)) * 100) / 100
const lectureEtalon = (e, etalonEnPremier) => {
  if (!e) return null
  const g = etalonEnPremier ? e.site_2 : e.site_1
  const r = etalonEnPremier ? e.site_1 : e.site_2
  if (!g || !r) return null
  const dD = g.design - r.design
  const dC = g.creativite - r.creativite
  const lecture = dD >= 0 && dC >= 0 ? 'egal' : (Math.abs(dD) <= 0.5 && Math.abs(dC) <= 0.5 ? 'proche' : 'en_dessous')
  return { lecture, gabarit: g, etalon: r }
}
const jugement = async (id, tag, phaseName, extra = '') => {
  const dossier = `${G(id)}jury/${tag}/`
  const etalonEnPremier = [...tag].reduce((t, c) => t + c.charCodeAt(0), 0) % 2 === 1 // ordre déterministe et variable d'une passe à l'autre ; le critique de l'étalon ne le connaît pas
  const preuves = await ag(socle('07-jury', `APPEL « PREUVES » (aucune note). Gabarit ${G(id)} ; direction ${id} ; passe ${tag} ; port ${PORT(id) + 1} ; dossier ${dossier}. Dans le dossier aveugle, place l'étalon en site-${etalonEnPremier ? 1 : 2} et le gabarit en site-${etalonEnPremier ? 2 : 1}. ${extra}`),
    { label: `preuves-${tag}:${id}`, phase: phaseName, schema: SCH_PREUVES, model: 'sonnet', effort: 'medium' })
  if (!preuves) return { id, tag, dossier, verdict: 'A_REVISER', motifs: ['preuves sans réponse'], note_stricte: null, notes: null, f01: 0, f2du: 0, controle_fail: 1, signature_image_fixe: null, etalon: null, corrections: [] }
  const [critique, etalon] = await parallel([
    () => ag(`Tu es un juré Awwwards qui découvre un site. Tu ne reçois que des preuves. Lis ${ROOT}/.claude/skills/jury/references/quality-bar.md (sections « Score rubric » et « Critic brief », sans ouvrir calibration.md) et applique le brief. Preuves : les planches de ${ROOT}/${dossier}planches/ (lis d'abord ${ROOT}/${dossier}planches/INDEX.md qui dit ce que montre chaque fichier) et les mesures de ${ROOT}/${dossier}controle.json. N'ouvre rien d'autre : ni le code, ni le dépôt, ni aucun fichier .md du gabarit, ni le web, ni les dossiers aveugle/ ou d'autres passes. Écris en une phrase l'idée du site telle que tu la lis. Puis le TEST DE LECTURE EN 5 SECONDES sur la planche du haut de l'accueil à 1440 (et 1366×768 si présente), comme un visiteur pressé : que fait l'entreprise ? quels sont ses services ? comment la contacter ? Réponds avec ce que tu as lu ; mets dans effort chaque question dont la réponse t'a demandé de chercher (défilement, lecture fine, déduction). Puis la GRILLE (ok ou defaut, chacun prouvé par une planche dans ta carte) : services_visibles (les services du métier, nommés en grand, dans les deux premiers écrans, chacun menant à sa page ; pas une entrée par matière, cas unique ou sous-segment), hierarchie (par écran un titre principal, au plus un sous-titre, un appel primaire et un secondaire ; premier écran ≤ 3 images et ≤ 2 niveaux de titre ; ni numéros de carte, ni compteurs décoratifs, ni redites du nom, ni libellés mécaniques ; corps lisible ; voir mesures.premier_ecran de controle.json), interaction_utile (chaque interaction apprend quelque chose ; déclencheur et visuel visibles ensemble ; pas de clic qui surligne seulement ni d'animation gratuite ; pas de grille 2×2 de phases au lieu d'une séquence), pages_structurees (pages service et réalisation en sections distinctes à intertitres ; ni deux colonnes qui défilent l'une contre l'autre, ni « photos partout, presque pas de texte »), finition_pro (relief, fonds alternés, sections distinctes, images bien cadrées, schémas professionnels ; un site « cru » ou amateur est en défaut), segment_equilibre (le héros et les réalisations mises en avant couvrent plusieurs types de travaux ; aucun ne domine), beaute_premier_ecran (sur les planches du haut de l'accueil à 1440 et 390 : le premier écran est-il beau et bien structuré ? composition tenue, masses équilibrées, hiérarchie franche, sous-titre et appels à leur place, photo finie et nette, aucun ornement générique ; un héros laid, bancal ou déséquilibré est en défaut même si les autres règles sont tenues ; si la planche « cahier | construit » existe, dis aussi si la signature du cahier se lit au repos). Note design, usabilite, creativite, contenu de 1 à 10 (pars de 6 ; chaque point au-dessus se gagne par une preuve citée). Liste les corrections, les plus rentables d'abord, chacune avec niveau F0 (faux, cassé, bloquant), F1 (majeur), F2 (notable), F3 (détail), nature (design, creativite, usabilite, contenu, technique) et quoi (fichier de planche cité, ce qui ne va pas, quoi changer). Écris ta carte dans ${ROOT}/${dossier}CRITIQUE.md. Plafond : 25 réponses.`,
      { label: `critique-${tag}:${id}`, phase: phaseName, schema: SCH_CRITIQUE, model: P.modele_critique, effort: 'high' }),
    () => ag(`Tu compares deux sites que tu ne connais pas, sur preuves seulement : ${ROOT}/${dossier}aveugle/site-1/ et ${ROOT}/${dossier}aveugle/site-2/ (mêmes vues pour les deux : bureau haut, deux vues de défilement, mobile haut). N'ouvre rien d'autre (aucun autre fichier du dossier, ni code, ni web). Avec la grille « Score rubric » de ${ROOT}/.claude/skills/jury/references/quality-bar.md, note pour chacun Design et Créativité de 1 à 10, au demi-point, en partant de 6. Écris ${ROOT}/${dossier}aveugle/NOTES.md (deux lignes de preuve par site). Plafond : 10 réponses.`,
      { label: `etalon-${tag}:${id}`, phase: phaseName, schema: SCH_ETALON, model: 'sonnet', effort: 'medium' }),
  ])
  // v3 : chaque question du test de 5 s qui demande un effort est un F1 usabilité (R12) ; services, pages intérieures et finition en défaut sont des F1 (R1, R6, R8) ; v4 : premier écran laid ou bancal = F1 design (G14).
  const QUESTIONS = { que_fait: 'ce que fait l\'entreprise', services: 'ses services', contact: 'comment la contacter' }
  const v3 = [
    ...[...new Set(critique?.lecture_5s?.effort || [])].filter((q) => QUESTIONS[q]).map((q) => ({ niveau: 'F1', nature: 'usabilite', quoi: `R12 test de lecture en 5 s : ${QUESTIONS[q]} ne se lit pas sans effort au premier écran (CRITIQUE.md)` })),
    ...[['services_visibles', 'usabilite', 'R1 les services ne ressortent pas dans les deux premiers écrans (nom en grand, lien vers chaque page, liste par catégories)'],
      ['pages_structurees', 'design', 'R6 pages intérieures sans structure (sections distinctes, intertitres, service en grand)'],
      ['finition_pro', 'design', 'R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs)'],
      ['beaute_premier_ecran', 'design', 'G14 premier écran laid ou bancal : recomposer la structure du héros (disposition, masses, hiérarchie, photo) en gardant palette, direction artistique et idée']]
      .filter(([k]) => critique?.grille?.[k] === 'defaut').map(([, nature, quoi]) => ({ niveau: 'F1', nature, quoi: `${quoi} (CRITIQUE.md)` })),
    ...[['hierarchie', 'design', 'R2 hiérarchie : trop de texte, de titres ou d\'images par écran'], ['interaction_utile', 'creativite', 'R4 interaction sans bénéfice ou mal placée'], ['segment_equilibre', 'contenu', 'R10 un segment domine la page']]
      .filter(([k]) => critique?.grille?.[k] === 'defaut').map(([, nature, quoi]) => ({ niveau: 'F2', nature, quoi: `${quoi} (CRITIQUE.md)` })),
  ]
  const corrections = [...(preuves.corrections || []), ...(critique?.corrections || []), ...v3]
  const note = critique ? strict(critique.notes) : null
  const f01 = corrections.filter((c) => c.niveau === 'F0' || c.niveau === 'F1').length
  const f2du = corrections.filter((c) => c.niveau === 'F2' && ['design', 'usabilite'].includes(c.nature)).length
  const fails = preuves.build_ok ? preuves.controle_fail : Math.max(1, preuves.controle_fail || 0)
  const accepte = !!critique && note >= P.seuil_strict && f01 === 0 && f2du <= P.f2_max && fails === 0
  const motifs = []
  if (!critique) motifs.push('critique sans réponse')
  if (critique && note < P.seuil_strict) motifs.push(`note stricte ${note} < ${P.seuil_strict}`)
  if (f01) motifs.push(`${f01} F0/F1${v3.some((c) => c.niveau === 'F1') ? ` (dont ${v3.filter((c) => c.niveau === 'F1').length} des règles v3 et v4)` : ''}`)
  if (f2du > P.f2_max) motifs.push(`${f2du} F2 design/usabilité > ${P.f2_max}`)
  if (fails) motifs.push(`controle-gabarit ${fails} FAIL`)
  return { id, tag, dossier, verdict: accepte ? 'ACCEPTE' : 'A_REVISER', motifs, note_stricte: note, notes: critique?.notes || null, idee: critique?.idee || null, lecture_5s: critique?.lecture_5s || null, grille: critique?.grille || null, v3_f1: v3.filter((c) => c.niveau === 'F1').length, f01, f2du, controle_fail: fails, signature_image_fixe: preuves.signature_image_fixe, etalon: lectureEtalon(etalon, etalonEnPremier), corrections }
}
const resumeJury = (j) => ({ passe: j?.tag, verdict: j?.verdict, note: j?.note_stricte, f01: j?.f01, v3_f1: j?.v3_f1 ?? 0, fails: j?.controle_fail, etalon: j?.etalon?.lecture ?? null })
const verdictTexte = (j) => JSON.stringify({ verdict: j.verdict, motifs: j.motifs, note_stricte: j.note_stricte, notes: j.notes, lecture_5s: j.lecture_5s, grille: j.grille, etalon: j.etalon, signature_image_fixe: j.signature_image_fixe, corrections: j.corrections })
const reviser = (id, j, phaseName, fichier) => ag(socle('08-revision', `Gabarit ${G(id)} ; port ${PORT(id)}. Commence par écrire ${G(id)}${fichier.replace('REVISION', 'JURY')} avec ce verdict CALCULÉ par le workflow (ne le discute pas) : ${verdictTexte(j)}. Preuves et carte du critique : ${j.dossier}PREUVES.md et ${j.dossier}CRITIQUE.md. Traite les corrections (en respectant ${DATA}/DECISIONS.md) ; planche avant / après du premier écran contre le cahier et DECISIONS.md avant de conclure (une correction qui perd la signature ou défait une décision est reprise) ; applique le garde-fou anti-slop du rôle (3c : Impeccable avant / après par scripts/impeccable-distincts.mjs, défauts distincts non en hausse, rien de ce que ANTISLOP.md déclare retiré n'est remis) ; ramène controle-gabarit à 0 FAIL en mode strict. Écris ${fichier} avec une preuve (mesure ou capture du build) par correction.`),
  { label: `${fichier.replace('.md', '').toLowerCase()}:${id}`, phase: phaseName, schema: SCH_REVISION, ...modeleRevision(j.corrections) })

const boucleJury = async (id, initial) => {
  let j = null
  const passes = []
  for (let p = 1; p <= P.passes_max; p++) {
    j = p === 1 && initial ? initial : await jugement(id, `p${p}`, 'Jury')
    passes.push(resumeJury(j))
    if (j.verdict === 'ACCEPTE') {
      const fin = await ag(socle('08-revision', `FINITION F2 du gabarit ${G(id)} (accepté). Commence par écrire ${G(id)}JURY-${p}.md avec ce verdict CALCULÉ : ${verdictTexte(j)}. Traite les F2 restants puis les F3 qui coûtent une ligne, sans toucher à la signature ni défaire ${DATA}/DECISIONS.md ; applique le garde-fou anti-slop du rôle (3c : Impeccable avant / après par scripts/impeccable-distincts.mjs, défauts distincts non en hausse, rien de ce que ANTISLOP.md déclare retiré n'est remis) ; ramène controle-gabarit à 0 FAIL en mode strict (port ${PORT(id)}). Écris FINITION.md avec une preuve (mesure ou capture du build) par correction.`),
        { label: `finition:${id}`, phase: 'Jury', schema: SCH_REVISION, model: 'sonnet', effort: 'medium' })
      if (fin?.controle_fail) log(`${id} : la finition laisse ${fin.controle_fail} FAIL de controle-gabarit (repris à la clôture)`)
      break
    }
    if (p === P.passes_max) break
    const rev = await reviser(id, j, 'Jury', `REVISION-${p}.md`)
    if (rev?.amendements?.length) (bilan.amendements ||= []).push(...rev.amendements.map((a) => `${id} : ${a}`))
  }
  const statut = j?.verdict === 'ACCEPTE' ? 'accepte' : 'escalade'
  if (statut === 'escalade') log(`${id} : pas accepté après ${P.passes_max} passes (${(j?.motifs || []).join(' ; ')}) : à trancher par un humain`)
  return { id, statut, passes, dernier: j ? { note: j.note_stricte, f01: j.f01, v3_f1: j.v3_f1 ?? 0, grille: j.grille, fails: j.controle_fail, etalon: j.etalon?.lecture ?? null, motifs: j.motifs } : null }
}

let gabarits = []
if (faire('jury')) {
  phase('Jury')
  // Les 3 premiers jurys d'abord (barrière voulue : l'agent « défauts communs » a besoin des trois), puis tous en pipeline.
  const vague1 = ids.slice(0, Math.min(3, ids.length))
  const premiers = await parallel(vague1.map((id) => () => jugement(id, 'p1', 'Jury')))
  if (ids.length > 3) {
    const lus = premiers.filter(Boolean)
    bilan.defauts_communs = await ag(socle('07b-defauts-communs', `Premiers jurys : ${JSON.stringify(lus.map((j) => ({ id: j.id, dossier: j.dossier, note: j.note_stricte, corrections: j.corrections })))}. Gabarits de la collection : ${ids.join(', ')}. Port : ${PORT_COLLECTION}.`),
      { label: 'defauts-communs', phase: 'Jury', schema: SCH_DEFAUTS, model: 'sonnet', effort: 'high' })
    log(`Défauts communs : ${(bilan.defauts_communs?.defauts || []).length} relevés ; socle corrigé : ${bilan.defauts_communs?.socle_corrige ? 'oui' : 'non'} ; gabarits patchés : ${(bilan.defauts_communs?.gabarits_patches || []).length}`)
  }
  const init = {}
  vague1.forEach((id, i) => { if (premiers[i]) init[id] = premiers[i] })
  gabarits = (await pipeline(ids, (_, id) => boucleJury(id, init[id]))).filter(Boolean)
  bilan.gabarits = gabarits
  log(`Jury : ${gabarits.filter((g) => g.statut === 'accepte').length}/${gabarits.length} acceptés (note stricte ≥ ${P.seuil_strict}, 0 F0/F1, ≤ ${P.f2_max} F2 design/usabilité, 0 FAIL)`)
}

// ---------- 7g. Anti-slop (v5.1) : par gabarit, après la dernière révision, avant la revue de collection ----------
// Retire les tics d'IA sans changer la DA (roles/06c-anti-slop.md) ; contrôle strict ensuite (0 FAIL), sans commit.
if (faire('antislop')) {
  phase('Anti-slop')
  const passe = async (_, id) => {
    const r = await ag(socle('06c-anti-slop', `Gabarit ${G(id)} ; port ${PORT(id)} ; cahier : direction ${id} de ${DATA}/directions.json. Mesure Impeccable avant / après par scripts/impeccable-distincts.mjs (jamais --fix), retire les tics d'IA visuels et rédactionnels sans changer la DA protégée (cahier, DESIGN.md, ${DATA}/DECISIONS.md), réécris selon avoid-ai-writing-fr en vérifiant chaque fait dans ${DATA}/client/donnees.json, puis rebuild et controle-gabarit strict (--json ${G(id)}qa/controle-antislop.json) à 0 FAIL. Écris ${G(id)}ANTISLOP.md (30 lignes au plus). Ne commite pas.`),
      { label: `antislop:${id}`, phase: 'Anti-slop', schema: SCH_ANTISLOP, model: 'sonnet', effort: 'medium' })
    let fails = r ? r.controle_fail : null
    if (fails !== 0) {
      log(`${id} : anti-slop ${r ? `à ${fails} FAIL` : 'sans réponse'} ; QA stricte`)
      const q = await qa(id, 'Anti-slop', 'antislop', `Garde-fou : ne remets aucun élément que ${G(id)}ANTISLOP.md déclare retiré (ligne « Retirés »), n'ajoute aucun tic d'IA.`)
      fails = q?.fails ?? null
    }
    return { id, avant: r?.avant ?? null, apres: r?.apres ?? null, textes_reecrits: r?.textes_reecrits ?? null, fails, resume: r?.resume ?? null }
  }
  bilan.antislop = (await pipeline(ids, passe)).filter(Boolean)
  const somme = (k, c) => bilan.antislop.reduce((s, a) => s + (a[k]?.[c] || 0), 0)
  log(`Anti-slop : défauts distincts Impeccable ${somme('avant', 'distincts')} → ${somme('apres', 'distincts')} ; ${bilan.antislop.reduce((s, a) => s + (a.textes_reecrits || 0), 0)} textes réécrits ; FAIL restants : ${bilan.antislop.filter((a) => a.fails !== 0).map((a) => a.id).join(', ') || 'aucun'}`)
}

// ---------- 8. Revue de la collection, révisions, rejury jusqu'à 0 F0/F1 ----------
let bloque = []
if (faire('collection')) {
  phase('Collection')
  const revue = await ag(socle('09-revue-collection', `Écris ${DATA}/REVUE-COLLECTION.md. Gabarits : ${ids.map((i) => G(i)).join(', ')}. Port : ${PORT_COLLECTION}. Résultats des jurys : ${JSON.stringify(gabarits.map((g) => ({ id: g.id, statut: g.statut, dernier: g.dernier })))}.`),
    { label: 'revue-collection', phase: 'Collection', schema: SCH_COLLECTION, model: 'opus', effort: 'xhigh' })
  bilan.revue_collection = { verdict: revue?.verdict, cibles: (revue?.cibles || []).map((c) => c.id), defauts_communs: revue?.defauts_communs }
  const cibles = (revue?.cibles || []).map((c) => ({ ...c, id: norm(c.id) })).filter((c) => c.id)
  if ((revue?.cibles || []).length && !cibles.length) log(`Revue de collection : cibles non reconnues (${revue.cibles.map((c) => c.id).join(', ')})`)
  const noteAvant = Object.fromEntries(gabarits.map((g) => [g.id, g.dernier?.note ?? null]))
  if (cibles.length) {
    log(`Revue de collection : ${revue.verdict}, ${cibles.length} gabarits à réviser (${cibles.map((c) => c.id).join(', ')})`)
    const finales = await pipeline(cibles, async (_, c) => {
      await ag(socle('08-revision', `RÉVISION FINALE du gabarit ${G(c.id)} : corrections de la section « ${c.id} » de ${DATA}/REVUE-COLLECTION.md (et défauts communs qui le concernent) : ${JSON.stringify(c.corrections)}. Port : ${PORT(c.id)}. Planche avant / après du premier écran contre le cahier et ${DATA}/DECISIONS.md ; applique le garde-fou anti-slop du rôle (3c : Impeccable avant / après par scripts/impeccable-distincts.mjs, défauts distincts non en hausse, rien de ce que ANTISLOP.md déclare retiré n'est remis) ; ramène controle-gabarit à 0 FAIL en mode strict. Écris REVISION-collection.md avec une preuve par correction.`),
        { label: `revision-finale:${c.id}`, phase: 'Collection', schema: SCH_REVISION, ...modeleRevision(c.corrections) })
      let j = await jugement(c.id, 'final', 'Collection', `Vérifie aussi, une par une, les corrections demandées pour ${c.id} dans ${DATA}/REVUE-COLLECTION.md (non faite = correction F1).`)
      const tours = [resumeJury(j)]
      // Garde : un F0/F1 ou une note en baisse renvoie en révision puis en rejury (2 tours au plus).
      for (let t = 2; t <= 3; t++) {
        const baisse = noteAvant[c.id] != null && j.note_stricte != null && j.note_stricte < noteAvant[c.id]
        if (!j.f01 && !baisse) break
        await reviser(c.id, j, 'Collection', `REVISION-final${t}.md`)
        j = await jugement(c.id, `final${t}`, 'Collection')
        tours.push(resumeJury(j))
      }
      return { id: c.id, tours, f01: j.f01, note: j.note_stricte, fails: j.controle_fail }
    })
    bilan.jury_final = finales.filter(Boolean)
    bloque = bilan.jury_final.filter((f) => f.f01 > 0).map((f) => f.id)
    bilan.controle = await ag(`${commun()}
Contrôle final de la collection ${S} : lis ${DATA}/REVUE-COLLECTION.md, puis pour chaque gabarit révisé REVISION-collection.md et le dernier JURY. Relance scripts/q.sh heros-${S} node scripts/planche-heros.mjs ${S} --port ${PORT_COLLECTION} --out ${DATA}/heros/final/ et regarde les deux planches : chaque paire trop proche signalée par la revue est-elle résolue ? Ajoute à REVUE-COLLECTION.md une section « Contrôle final » : vérifié / restant, avec preuve (fichier de planche, ligne de controle.json). Au plus 25 réponses.`,
      { label: 'controle-final', phase: 'Collection', schema: SCH_CONTROLE, model: 'sonnet', effort: 'medium' })
    const prop = await propagationLecture('revision', 'Collection')
    bilan.propagation_revision = prop?.resume ?? null
    if (prop?.resume) log(`Propagation du socle (lecture, fin des révisions) : ${prop.resume.slice(0, 300)}`)
  } else {
    log(`Revue de collection : ${revue?.verdict ?? 'non rendue'}, aucune révision demandée`)
  }
  // Un gabarit sorti du jury avec un F0/F1 et non rejugé ici bloque aussi la clôture.
  const rejuges = new Set((bilan.jury_final || []).map((f) => f.id))
  for (const g of gabarits) if (g.dernier?.f01 > 0 && !rejuges.has(g.id)) bloque.push(g.id)
  if (bloque.length) log(`Clôture bloquée : F0/F1 encore ouverts sur ${bloque.join(', ')} après la revue de collection`)
}

// ---------- 9. Clôture : contrôle de toute la collection, aperçus, index, bilan ; jamais de publication ----------
if (faire('cloture')) {
  phase('Clôture')
  if (bloque.length) {
    bilan.pret_a_publier = false
    bilan.bloque = bloque
    log('Clôture non lancée : relancer avec phase « collection » et ids après correction des F0/F1')
    return bilan
  }
  const ctlCollection = () => ag(`${commun()}
Agent d'exécution. Pour chaque gabarit ${ids.map((i) => `${S}-${i}`).join(', ')}, en série : scripts/q.sh ctl-${S}-<id> node scripts/controle-gabarit.mjs ${S}-<id> --port ${PORT_COLLECTION} --data ${DATA}/ --json gabarits/${S}-<id>/qa/controle-cloture.json (mode strict : jamais --souple ; code 1 = au moins un FAIL : continue). Rends pour chacun le nombre de FAIL et de WARN lus dans le JSON (jq '.fail|length'). Arrête le serveur du port à la fin. Au plus 20 réponses.`,
    { label: 'controle-collection', phase: 'Clôture', schema: SCH_CTL_COLLECTION, model: 'sonnet', effort: 'low' })
  let ctl = await ctlCollection()
  let enFail = (ctl?.resultats || []).filter((r) => r.fails > 0).map((r) => norm(r.id)).filter(Boolean)
  if (enFail.length) {
    log(`Clôture : controle-gabarit en FAIL sur ${enFail.join(', ')} ; reprise QA`)
    await pipeline(enFail, (_, id) => qa(id, 'Clôture', 'cloture', `Garde-fou anti-slop : ne remets aucun élément que ${G(id)}ANTISLOP.md déclare retiré (s'il existe), n'ajoute aucun tic d'IA.`))
    ctl = await ctlCollection()
    enFail = (ctl?.resultats || []).filter((r) => r.fails > 0).map((r) => norm(r.id) || r.id)
  }
  if (!ctl) enFail = ['controle-collection sans réponse']
  bilan.controle_cloture = ctl?.resultats || []
  const propCloture = await propagationLecture('cloture', 'Clôture')
  bilan.propagation_cloture = propCloture?.resume ?? null
  const resultats = {
    gabarits: (bilan.gabarits || []).map((g) => ({ id: g.id, statut: g.statut, passes: g.passes, dernier: g.dernier })),
    jury_final: bilan.jury_final, antislop: bilan.antislop || [], controle: bilan.controle, controle_cloture: bilan.controle_cloture, heros: bilan.heros,
    defauts_communs: bilan.defauts_communs?.defauts, amendements: bilan.amendements || [],
    propagation: { construction: bilan.propagation_construction ?? null, revision: bilan.propagation_revision ?? null, cloture: bilan.propagation_cloture ?? null },
    v3: { f1_regles_dernier_jury: (bilan.gabarits || []).reduce((t, g) => t + (g.dernier?.v3_f1 || 0), 0), grilles: (bilan.gabarits || []).map((g) => ({ id: g.id, grille: g.dernier?.grille || null })) },
    cout: { agents: NB_AGENTS + 1, jetons_sortie: budget.spent() },
  }
  bilan.cloture = await ag(socle('10-cloture', `Résultats du workflow à reporter dans BILAN.md et data/portfolio-indicateurs.json : ${JSON.stringify(resultats)}. Gabarits encore en FAIL : ${JSON.stringify(enFail)} (si la liste n'est pas vide, pret_a_publier est faux). categorie_id du CDM (table categorie) : ${A.categorie_id ?? 'à lire dans la base de prospection'}. Port : ${PORT_COLLECTION}. Tu peux commiter et pousser sur la branche de travail ; tu ne publies pas.`),
    { label: 'cloture', phase: 'Clôture', schema: SCH_CLOTURE, model: 'sonnet', effort: 'medium' })
  bilan.pret_a_publier = !!bilan.cloture?.pret_a_publier && !enFail.length
  log(`Clôture : pret_a_publier = ${bilan.pret_a_publier} (la session mère publie par scripts/publier.sh)`)
}

return bilan
