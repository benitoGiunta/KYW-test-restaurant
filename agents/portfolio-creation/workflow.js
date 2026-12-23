export const meta = {
  name: 'portfolio-creation',
  description: 'Crée une collection de N gabarits originaux pour un corps de métier : cadrage, collecte, évaluation, directions, construction, jury indépendant, revue de collection, révision',
  whenToUse: 'Lancer avec args = { metier, slug, client: { nom, site, ville }, nb_directions?, phase?, ids? } (mode d emploi : agents/portfolio-creation/README.md)',
  phases: [
    { title: 'Cadrage', detail: 'fiche métier (opus high) puis dossier du client de référence (sonnet medium)' },
    { title: 'Collecte', detail: '4 angles en parallèle (sonnet medium), fusion et lots (haiku low)' },
    { title: 'Évaluation', detail: 'par lot en pipeline : captures (haiku low) puis notation (sonnet high) ; familles (sonnet medium)' },
    { title: 'Directions', detail: 'cahiers (opus xhigh), critique adversariale (sonnet high), reprise (opus high)' },
    { title: 'Socle', detail: 'socle Astro du métier (sonnet medium)' },
    { title: 'Construction', detail: 'par gabarit en pipeline : structure (sonnet high), signature (opus high), captures (haiku low), QA (sonnet medium)' },
    { title: 'Jury', detail: 'jury indépendant (opus high) puis révision (opus high ou sonnet medium), jusqu à passes_max' },
    { title: 'Collection', detail: 'revue de la collection (opus xhigh), révisions ciblées en parallèle (opus high), jury final, contrôle (sonnet medium)' },
    { title: 'Clôture', detail: 'bilan, leçons, index, commit (sonnet medium)' },
  ],
}

// ---------- Paramètres ----------
const A = args || {}
if (!A.metier || !A.slug || !(A.client || A.prospects)) throw new Error('args.metier, args.slug et args.client (ou args.prospects) sont obligatoires')
const ROOT = A.racine || '/home/user/KYW-test-restaurant'
const PKG = `${ROOT}/agents/portfolio-creation`
const S = A.slug
const DATA = `data/portfolio-${S}`
const P = {
  metier: A.metier, slug: S, client: A.client || null, prospects: A.prospects || null,
  nb_directions: A.nb_directions || 15,
  quota_independants: A.quota_independants ?? 0.2,
  cible_collecte: A.cible_collecte || 140,
  seuil_reference: A.seuil_reference || 7.5,
  seuil_jury: A.seuil_jury || 8.0,
  passes_max: A.passes_max || 3,
  publier: !!A.publier,
}
const ORDRE = ['cadrage', 'collecte', 'evaluation', 'directions', 'socle', 'construction', 'collection', 'cloture']
const DEPART = ORDRE.indexOf(A.phase || 'cadrage')
if (DEPART < 0) throw new Error(`phase inconnue : ${A.phase}`)
const FIN = ORDRE.indexOf(A.jusqua || 'cloture')
if (FIN < DEPART) throw new Error(`jusqua (${A.jusqua}) précède phase`)
const faire = (etape) => ORDRE.indexOf(etape) >= DEPART && ORDRE.indexOf(etape) <= FIN

// ---------- Socle commun des prompts ----------
const socle = (role, extra = '') => `Tu travailles dans le dépôt ${ROOT} (cd ${ROOT} avant toute commande), en français, sans poser de question.
Rôle : lis ${PKG}/roles/${role}.md et applique-le ; vocabulaire commun : ${PKG}/taxonomie.md (quand ton rôle le cite).
Si ${ROOT}/agents/sobriete.md existe, ses règles s'appliquent (sorties longues via scripts/q.sh, lectures ≤ 80 lignes, aucune attente > 5 min, 40 réponses au plus puis ETAT.md).
Le hook du dépôt refuse, sans le préfixe « scripts/q.sh <nom-court> », toute commande node ou python3 sur un fichier de scripts/ (y compris .claude/skills/*/scripts/ et scripts/planche.py, capture-site.mjs, build-site.mjs), pnpm, npx, playwright et curl : préfixe-les toujours (exceptions sans préfixe : serve.mjs, et curl -s --retry 15 --retry-connrefused --retry-delay 1 -o /dev/null). Si WebFetch n'est pas dans tes outils, lis une page par « scripts/q.sh web-<nom> curl -sL --max-time 20 <url> » puis grep dans le journal .logs/. Ne commite pas (sauf rôle clôture). Paramètres du run : ${JSON.stringify(P)}. Données du métier : ${DATA}/.
${extra}`

// ---------- Schémas ----------
const OBJ = (properties, required) => ({ type: 'object', properties, required: required || Object.keys(properties) })
const SCH_CADRAGE = OBJ({ segments: { type: 'array', items: { type: 'string' } }, parcours_essentiels: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } })
const SCH_SIMPLE = OBJ({ ok: { type: 'boolean' }, resume: { type: 'string' } })
const SCH_COLLECTE = OBJ({ angle: { type: 'string' }, nb_sites: { type: 'integer' }, resume: { type: 'string' } })
const SCH_FUSION = OBJ({ total: { type: 'integer' }, nb_lots: { type: 'integer', description: 'nombre de fichiers lots/lot-<n>.json écrits (numérotés de 1 à nb_lots)' }, part_independants: { type: 'number', description: 'fraction entre 0 et 1' } })
const SCH_EVAL = OBJ({ lot: { type: 'integer' }, evalues: { type: 'integer' }, inaccessibles: { type: 'integer' }, au_dessus_seuil: { type: 'integer' } })
const SCH_FAMILLES = OBJ({ nb_familles: { type: 'integer' }, au_dessus_seuil: { type: 'integer' }, resume: { type: 'string' } })
const SCH_DIRECTIONS = OBJ({ ids: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } })
const SCH_CRITIQUE = OBJ({ verdict: { type: 'string', enum: ['OK', 'A_REPRENDRE'] }, a_reprendre: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } })
const SCH_BUILD = OBJ({ build_ok: { type: 'boolean' }, reste: { type: 'string' } })
const SCH_QA = OBJ({ build_ok: { type: 'boolean' }, fails: { type: 'integer' }, erreurs_console: { type: 'integer' }, resume: { type: 'string' } })
const CORR = { type: 'array', items: OBJ({ niveau: { type: 'string', enum: ['F0', 'F1', 'F2', 'F3'] }, nature: { type: 'string', enum: ['design', 'creativite', 'usabilite', 'contenu', 'technique'] }, quoi: { type: 'string' } }) }
const SCH_JURY = OBJ({ verdict: { type: 'string', enum: ['ACCEPTE', 'A_REVISER'] }, note_critique: { type: 'number' }, estimation_jury: { type: 'number' }, etalon: { type: 'string', enum: ['egal', 'proche', 'en_dessous'] }, corrections: CORR })
const SCH_REVISION = OBJ({ build_ok: { type: 'boolean' }, faites: { type: 'integer' }, non_faites: { type: 'integer' }, amendements: { type: 'array', items: { type: 'string' } } })
const SCH_COLLECTION = OBJ({ verdict: { type: 'string', enum: ['PRETE', 'A_REVISER'] }, cibles: { type: 'array', items: OBJ({ id: { type: 'string' }, corrections: CORR }) }, defauts_communs: { type: 'array', items: { type: 'string' } } })
const SCH_CONTROLE = OBJ({ verifies: { type: 'array', items: { type: 'string' } }, restants: { type: 'array', items: { type: 'string' } }, resume: { type: 'string' } })

// Modèle de la révision selon la nature des corrections (README : opus high si design ou créativité visés).
const modeleRevision = (corrections) => {
  const lourd = (corrections || []).some((c) => ['F0', 'F1', 'F2'].includes(c.niveau) && ['design', 'creativite'].includes(c.nature))
  return lourd ? { model: 'opus', effort: 'high' } : { model: 'sonnet', effort: 'medium' }
}

// Captures et audit d'un gabarit : agent mécanique (haiku low), avant chaque agent qui les exploite.
const captures = (id, port, etape, phaseName) => agent(`Tu es un agent d'exécution mécanique dans ${ROOT} (cd ${ROOT}). Gabarit : gabarits/${S}-${id}/. Toutes les commandes longues via scripts/q.sh.
1) scripts/q.sh ${S}-${id}-${etape}-build node scripts/build-site.mjs gabarits/${S}-${id} ; si échec, écris l'erreur (grep -m5 -i error dans le journal) dans gabarits/${S}-${id}/QA-${etape}.md et arrête (build_ok false).
2) node .claude/skills/awwwards/scripts/serve.mjs dist --port ${port} > .logs/serve-${S}-${id}.log 2>&1 & ; note le PID ; curl -s --retry 15 --retry-connrefused --retry-delay 1 -o /dev/null http://127.0.0.1:${port}/gabarits/${S}-${id}/
3) U=http://127.0.0.1:${port}/gabarits/${S}-${id}/ ; scripts/q.sh ${S}-${id}-${etape}-shoot node .claude/skills/awwwards/scripts/shoot.mjs $U --crawl --nav --out .shots-${S}-${id}-${etape} ; scripts/q.sh ${S}-${id}-${etape}-audit node .claude/skills/awwwards/scripts/audit.mjs $U
4) Pour chaque dossier de page : scripts/q.sh planche-${S}-${id} python3 scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480
5) kill <PID>. 6) Écris gabarits/${S}-${id}/QA-${etape}.md : par page, chemins des captures et de la planche, chiffres des report.json (erreurs console, requêtes en échec, violations axe, CLS, LCP mobile et desktop, débordements, éléments cachés, clavier) ; lignes FAIL et nombre de WARN de l'audit. Des faits, pas d'analyse. Ne modifie aucune source. Au plus 20 réponses.`,
  { label: `captures-${etape}:${id}`, phase: phaseName, schema: SCH_QA, model: 'haiku', effort: 'low' })

const bilan = { slug: S }

// ---------- 0. Cadrage ----------
if (faire('cadrage')) {
  phase('Cadrage')
  bilan.cadrage = await agent(socle('00-cadrage'), { label: 'cadrage', phase: 'Cadrage', schema: SCH_CADRAGE, model: 'opus', effort: 'high' })
  if (!P.client && P.prospects) {
    await agent(socle('01a-choix-client', `Fais UNIQUEMENT la partie A (présélection et captures) de ton rôle. Prospects : ${JSON.stringify(P.prospects)}. Au plus 30 réponses.`),
      { label: 'choix-client:captures', phase: 'Cadrage', model: 'haiku', effort: 'low' })
    const choix = await agent(socle('01a-choix-client', `Fais UNIQUEMENT la partie B (choix) de ton rôle ; la partie A est faite (${DATA}/client/CANDIDATS.md).`),
      { label: 'choix-client', phase: 'Cadrage', schema: OBJ({ bce: { type: 'string' }, nom: { type: 'string' }, site: { type: 'string' }, ville: { type: 'string' }, remplacants: { type: 'array', items: { type: 'object' } } }), model: 'opus', effort: 'high' })
    P.client = choix ? { nom: choix.nom, site: choix.site, ville: choix.ville, bce: choix.bce } : null
    bilan.choix_client = choix
    log(`Client de référence choisi : ${choix?.nom} (${choix?.site})`)
    if (!P.client) throw new Error('choix du client de référence impossible : voir client/CANDIDATS.md')
  }
  bilan.client = await agent(socle('01-client-reference', `Client de référence : ${JSON.stringify(P.client)}.`), { label: 'client-reference', phase: 'Cadrage', schema: SCH_SIMPLE, model: 'sonnet', effort: 'medium' })
  log(`Cadrage : ${bilan.cadrage?.segments?.length ?? '?'} segments ; parcours essentiels ${bilan.cadrage?.parcours_essentiels?.join(', ')}`)
}

// ---------- 2. Collecte (4 angles en parallèle ; barrière justifiée : la fusion dédoublonne tout) ----------
let lots = A.lots || null
if (faire('collecte')) {
  phase('Collecte')
  const qD = P.quota_independants
  const parts = { A: 0.3, B: 0.25, C: 0.25, D: qD }
  const collectes = await parallel(['A', 'B', 'C', 'D'].map((x) => () => agent(socle('02-collecte', `Ton angle : ${x}. Cible : ${Math.round(P.cible_collecte * parts[x])} sites. Écris ${DATA}/collecte-${x}.json.`),
    { label: `collecte:${x}`, phase: 'Collecte', schema: SCH_COLLECTE, model: 'sonnet', effort: 'medium' })))
  bilan.collecte = collectes.filter(Boolean)
  const fusion = await agent(`Agent mécanique dans ${ROOT} (cd ${ROOT}). Fusionne ${DATA}/collecte-{A,B,C,D}.json en ${DATA}/sites.json : dédoublonne par domaine (garde l'entrée la plus riche, angles cumulés), écarte les URL vides. Si les indépendants (angle D seul) dépassent ${Math.round(qD * 100)} % du total, retire les derniers de collecte-D.json jusqu'au quota. Ajoute un champ slug (domaine sans www ni TLD, minuscules, tirets). Découpe en lots de 15 sites, en mélangeant les angles : ${DATA}/lots/lot-<n>.json (n à partir de 1). Script Python court écrit dans /tmp puis lancé par python3 /tmp/<fichier>.py ; n'imprime que des totaux. Au plus 10 réponses.`,
    { label: 'fusion', phase: 'Collecte', schema: SCH_FUSION, model: 'haiku', effort: 'low' })
  // Les lots sont numérotés 1..nb_lots (bug du 22/12 : la fusion rendait les tailles des lots au lieu de leurs numéros).
  lots = Array.from({ length: fusion?.nb_lots || 0 }, (_, i) => i + 1)
  log(`Collecte : ${fusion?.total ?? '?'} sites uniques, ${lots.length} lots, indépendants ${Math.round((fusion?.part_independants > 1 ? fusion.part_independants / 100 : fusion?.part_independants ?? 0) * 100)} %`)
}

// ---------- 3. Évaluation (pipeline par lot : captures puis notation, sans barrière) ----------
if (faire('evaluation')) {
  phase('Évaluation')
  if (!lots || !lots.length) throw new Error('aucun lot : relancer depuis la collecte ou passer args.lots')
  bilan.evaluation = (await pipeline(lots,
    (n) => agent(`Agent mécanique dans ${ROOT} (cd ${ROOT}). Les commandes node, python3 et curl passent par scripts/q.sh (le hook refuse sinon). Pour chaque site de ${DATA}/lots/lot-${n}.json, si ${DATA}/captures/<slug>/desktop-haut.png n'existe pas : scripts/q.sh cap-${S}-${n} node scripts/capture-site.mjs <url> ${DATA}/captures/<slug> --frames 6 --timeout 60000 (en série, un site à la fois), toujours avec --clic "Accepter" --clic "Tout accepter" --clic "Accept all" --clic "J'accepte" --supprimer "#CybotCookiebotDialog" --supprimer "[id*=cookie]" --supprimer "[class*=cookie]" --supprimer "[class*=consent]". Puis contrôle : une planche par site (scripts/q.sh planche-${S}-${n} python3 scripts/planche.py <dossier>/planche.png <dossier>/desktop-haut.png <dossier>/desktop-frame-*.png <dossier>/mobile-haut.png --colonnes 4 --largeur 320) et un Read de chaque planche : si une vue est voilée (modale, préchargeur bloqué : ajoute --supprimer avec son sélecteur), vide, ou montre une erreur (429, 403), recapture une fois. Enfin compare les slugs de lots/lot-${n}.json aux dossiers de captures : aucun site du lot ne doit manquer au résumé. Écris ${DATA}/captures/RESUME-lot-${n}.md : un site par ligne, slug, ok ou inaccessible (avec la cause en 5 mots). Au plus 40 réponses.`,
      { label: `captures-lot:${n}`, phase: 'Évaluation', model: 'haiku', effort: 'low' }),
    (_, n) => agent(socle('03-evaluation', `Lot : ${n}. Seuil de référence : ${P.seuil_reference}. Écris ${DATA}/eval-${n}.json (s'il existe déjà et couvre tout le lot, vérifie-le et rends-le sans refaire). Si ${DATA}/lots/lot-${n}.json n'existe pas, rends evalues 0 sans rien chercher.`),
      { label: `evaluation:${n}`, phase: 'Évaluation', schema: SCH_EVAL, model: 'sonnet', effort: 'high' }),
  )).filter(Boolean)
  const familles = await agent(`Tu travailles dans ${ROOT} (cd ${ROOT}), en français. Lis ${PKG}/taxonomie.md (section « Code de famille »). Calcule par script Python (python3, n'imprime que des totaux) les familles à partir de ${DATA}/eval-*.json (sites accessibles) : deux sites sont de la même famille s'ils partagent au moins 3 des 5 codes P,T,S,M,I dont S ; une famille = composante connexe, nommée par son code majoritaire. Écris ${DATA}/familles.json : [{code, membres: [{slug, url, total, angle, segment, libelle}] triés par total, moyenne, meilleure, libelles, segments, parcours (codes V), nb_au_dessus_seuil (total ≥ ${P.seuil_reference})}] trié par meilleure note. Puis relis les 10 premières familles et vérifie à l'œil (planche des desktop-haut de 4 membres) que le regroupement tient ; fusionne ou scinde à la main si une famille est incohérente, en le notant dans ${DATA}/FAMILLES.md. Au plus 20 réponses.`,
    { label: 'familles', phase: 'Évaluation', schema: SCH_FAMILLES, model: 'sonnet', effort: 'medium' })
  bilan.familles = familles
  log(`Évaluation : ${bilan.evaluation.reduce((s, e) => s + (e.evalues || 0), 0)} sites notés ; ${familles?.nb_familles ?? '?'} familles ; ${familles?.au_dessus_seuil ?? '?'} sites ≥ ${P.seuil_reference}`)
}

// ---------- 4. Directions : création, critique adversariale, reprise (2 tours au plus) ----------
let ids = A.ids || null
if (faire('directions')) {
  phase('Directions')
  const TOURS = A.tours_directions || 2
  const reprise = (liste, tour) => agent(socle('04-directions', `RÉVISION : reprends seulement les directions ${liste.join(', ')} selon ${DATA}/CRITIQUE-DIRECTIONS.md, puis le tableau de diversité de DIRECTIONS.md. Garde les ids des directions inchangées. Rends dans ids la liste COMPLÈTE des ${P.nb_directions} directions de directions.json, pas seulement celles reprises.`),
    { label: `reprise-directions:${tour}`, phase: 'Directions', schema: SCH_DIRECTIONS, model: 'opus', effort: 'high' })
  let tous
  let tour0 = 1
  if (A.reprendre?.length) {
    // Reprise ciblée d'une collection de directions existante (args.ids = liste complète, args.reprendre = à retravailler).
    if (!A.ids?.length) throw new Error('args.reprendre exige args.ids (liste complète des directions)')
    tous = [...A.ids]
    tour0 = A.tour_depart || 3
    await reprise(A.reprendre, tour0 - 1)
  } else {
    const dir = await agent(socle('04-directions', `Nombre de directions : ${P.nb_directions}.`), { label: 'directions', phase: 'Directions', schema: SCH_DIRECTIONS, model: 'opus', effort: 'xhigh' })
    tous = dir?.ids || []
  }
  for (let tour = tour0; tour < tour0 + TOURS; tour++) {
    const crit = await agent(socle('05-critique-directions', `Tour de critique ${tour}. Écris ${DATA}/CRITIQUE-DIRECTIONS.md (remplace l'éventuel tour précédent, garde son verdict en une ligne d'historique).`),
      { label: `critique-directions:${tour}`, phase: 'Directions', schema: SCH_CRITIQUE, model: 'sonnet', effort: 'high' })
    log(`Critique des directions (tour ${tour}) : ${crit?.verdict} ; à reprendre : ${(crit?.a_reprendre || []).join(', ') || 'aucune'}`)
    bilan.critique_directions = { tour, verdict: crit?.verdict, a_reprendre: crit?.a_reprendre || [] }
    if (!crit || crit.verdict === 'OK' || !crit.a_reprendre?.length) break
    if (tour === tour0 + TOURS - 1) { log(`Directions encore contestées après le tour ${tour} : ${crit.a_reprendre.join(', ')} (voir CRITIQUE-DIRECTIONS.md)`); break }
    const rep = await reprise(crit.a_reprendre, tour)
    // Bug du 22/12 : la reprise rendait seulement les ids repris ; on garde la liste complète.
    for (const id of rep?.ids || []) if (!tous.includes(id)) tous.push(id)
  }
  ids = tous
  bilan.directions = ids
}
if (FIN < ORDRE.indexOf('socle')) return bilan
if (!ids || !ids.length) throw new Error('aucune direction : relancer depuis « directions » ou passer args.ids')
const PORT = (id) => 4500 + 2 * Math.max(0, ids.indexOf(id))

// ---------- 5. Socle du métier ----------
if (faire('socle')) {
  phase('Socle')
  bilan.socle = await agent(`Tu travailles dans ${ROOT} (cd ${ROOT}), en français. Si gabarits/_socle-${S}/ existe et build, vérifie seulement. Sinon : cp -r gabarits/_socle gabarits/_socle-${S} (lis gabarits/_socle/README.md) ; renomme le package (gabarit-socle-${S}) ; remplace le modèle de données de src/data/site.ts (pensé pour un restaurant : carte, horaires, réservation) par le modele_donnees de ${DATA}/fiche-metier.json, rempli avec ${DATA}/client/donnees.json (drapeau placeholder: true par champ non prouvé) ; remplace le JSON-LD Restaurant par le type schema.org du métier ; pages neutres : accueil, services, réalisations ou équivalent, à propos, contact (ou devis selon le parcours principal), 404 ; garde le moteur, le layout, le pied de page de marque et robots noindex. scripts/q.sh install pnpm install à la racine puis scripts/q.sh socle-${S} node scripts/build-site.mjs gabarits/_socle-${S}. Mets à jour le README du socle. Au plus 35 réponses.`,
    { label: 'socle', phase: 'Socle', schema: SCH_SIMPLE, model: 'sonnet', effort: 'medium' })
}

// ---------- 6. Construction + jury (pipeline par gabarit, aucune barrière) ----------
const boucleJury = async (id, depart = 1) => {
  let jury = null
  const passes = []
  for (let p = depart; p <= P.passes_max; p++) {
    await captures(id, PORT(id), `jury${p}`, 'Jury')
    jury = await agent(socle('07-jury', `Gabarit : gabarits/${S}-${id}/ ; direction ${id} ; passe ${p} ; port ${PORT(id) + 1} ; seuil ${P.seuil_jury}. Captures : gabarits/${S}-${id}/QA-jury${p}.md. Écris JURY-${p}.md.`),
      { label: `jury${p}:${id}`, phase: 'Jury', schema: SCH_JURY, model: 'opus', effort: 'high' })
    passes.push({ passe: p, verdict: jury?.verdict, note: jury?.note_critique, etalon: jury?.etalon })
    if (jury && jury.verdict !== 'ACCEPTE' && (jury.estimation_jury ?? 0) >= P.seuil_jury && jury.etalon !== 'en_dessous' && !(jury.corrections || []).some(c => c.niveau === 'F0' || c.niveau === 'F1')) jury.verdict = 'ACCEPTE'
    if (!jury || jury.verdict === 'ACCEPTE') break
    if (p === P.passes_max) break
    const m = modeleRevision(jury.corrections)
    const rev = await agent(socle('08-revision', `Gabarit : gabarits/${S}-${id}/ ; corrections : JURY-${p}.md ; écris REVISION-${p}.md.`),
      { label: `revision${p}:${id}`, phase: 'Jury', schema: SCH_REVISION, ...m })
    if (rev?.amendements?.length) (bilan.amendements ||= []).push(...rev.amendements.map((a) => `${id} : ${a}`))
  }
  const statut = jury?.verdict === 'ACCEPTE' ? 'accepte' : 'escalade'
  if (statut === 'escalade') log(`${id} : pas accepté après ${P.passes_max} passes (dernière note ${jury?.note_critique ?? '?'}, étalon ${jury?.etalon ?? '?'}) : à trancher par un humain`)
  return { id, statut, passes, dernier: jury }
}

let gabarits = []
if (faire('construction')) {
  phase('Construction')
  const site = (id) => `gabarits/${S}-${id}/`
  gabarits = (await pipeline(ids,
    (id) => agent(socle('06-gabarit', `PHASE 1 (structure et contenu) du gabarit ${id} (${site(id)}). Pas d'animation avancée ni de QA navigateur. Termine par ETAT.md.`),
      { label: `structure:${id}`, phase: 'Construction', schema: SCH_BUILD, model: 'sonnet', effort: 'high' }),
    (_, id) => agent(socle('06-gabarit', `PHASE 2 (signature, art direction, mouvement) du gabarit ${id} (${site(id)}). Lis ETAT.md et DESIGN.md d'abord ; ne refais pas la phase 1. Pas de shoot complet. Port pour une capture ciblée : ${PORT(id)}. Mets ETAT.md à jour.`),
      { label: `signature:${id}`, phase: 'Construction', schema: SCH_BUILD, model: 'opus', effort: 'high' }),
    (_, id) => captures(id, PORT(id), 'build', 'Construction'),
    (_, id) => agent(socle('06-gabarit', `PHASE 3 (QA) du gabarit ${id} (${site(id)}). Lis ETAT.md puis QA-build.md et ses planches. Port : ${PORT(id)}. Écris FICHE.md, RAPPORT.md, apercu.png.`),
      { label: `qa:${id}`, phase: 'Construction', schema: SCH_BUILD, model: 'sonnet', effort: 'medium' }),
    (_, id) => boucleJury(id),
  )).filter(Boolean)
}
bilan.gabarits = gabarits
if (gabarits.length) log(`Construction : ${gabarits.filter((g) => g.statut === 'accepte').length}/${gabarits.length} acceptés par le jury`)

// ---------- 7. Revue de la collection, puis révision finale (une fois tous les sites faits) ----------
if (faire('collection')) {
  phase('Collection')
  const revue = await agent(socle('09-revue-collection', `Écris ${DATA}/REVUE-COLLECTION.md. Gabarits : ${ids.map((i) => `gabarits/${S}-${i}/`).join(', ')}.`),
    { label: 'revue-collection', phase: 'Collection', schema: SCH_COLLECTION, model: 'opus', effort: 'xhigh' })
  bilan.revue_collection = { verdict: revue?.verdict, cibles: (revue?.cibles || []).map((c) => c.id), defauts_communs: revue?.defauts_communs }
  // La revue renvoie parfois « <slug>-d01 » ou « d01-nom » : ramener chaque cible à l'id de direction.
  const norm = (x) => ids.find((i) => x === i || x === `${S}-${i}` || x.endsWith(`-${i}`) || x.startsWith(`${i}-`) || i.startsWith(`${x}-`))
  const cibles = (revue?.cibles || []).map((c) => ({ ...c, id: norm(c.id) })).filter((c) => c.id)
  if ((revue?.cibles || []).length && !cibles.length) log(`Revue de collection : cibles non reconnues (${revue.cibles.map((c) => c.id).join(', ')})`)
  if (cibles.length) {
    log(`Revue de collection : ${revue.verdict}, ${cibles.length} gabarits à réviser (${cibles.map((c) => c.id).join(', ')})`)
    const finales = (await pipeline(cibles,
      (c) => agent(socle('08-revision', `RÉVISION FINALE du gabarit gabarits/${S}-${c.id}/ : corrections de la section « ${c.id} » de ${DATA}/REVUE-COLLECTION.md (et défauts communs qui le concernent). Écris REVISION-collection.md.`),
        { label: `revision-finale:${c.id}`, phase: 'Collection', schema: SCH_REVISION, model: 'opus', effort: 'high' }),
      (_, c) => captures(c.id, PORT(c.id), 'final', 'Collection'),
      (_, c) => agent(socle('07-jury', `Gabarit : gabarits/${S}-${c.id}/ ; direction ${c.id} ; passe finale ; port ${PORT(c.id) + 1} ; seuil ${P.seuil_jury}. Captures : QA-final.md. Écris JURY-final.md. Vérifie aussi, une par une, les corrections demandées pour ${c.id} dans ${DATA}/REVUE-COLLECTION.md.`),
        { label: `jury-final:${c.id}`, phase: 'Collection', schema: SCH_JURY, model: 'opus', effort: 'high' }),
    )).filter(Boolean)
    bilan.jury_final = finales.map((j, i) => ({ id: cibles[i]?.id, verdict: j?.verdict, note: j?.note_critique, etalon: j?.etalon }))
    bilan.controle = await agent(`Tu travailles dans ${ROOT} (cd ${ROOT}), en français. Contrôle final de la collection ${S} : lis ${DATA}/REVUE-COLLECTION.md, puis pour chaque gabarit révisé REVISION-collection.md et JURY-final.md. Refais la planche des ${ids.length} heros desktop (gabarits/${S}-*/apercu.png après recapture de l'aperçu des gabarits révisés : node scripts/capture-site.mjs via scripts/q.sh, serveur sur le port 4590) et vérifie que chaque paire trop proche signalée est résolue. Ajoute à REVUE-COLLECTION.md une section « Contrôle final » : vérifié / restant, avec preuve. Au plus 25 réponses.`,
      { label: 'controle-final', phase: 'Collection', schema: SCH_CONTROLE, model: 'sonnet', effort: 'medium' })
  } else {
    log(`Revue de collection : ${revue?.verdict ?? 'non rendue'}, aucune révision demandée`)
  }
}

// ---------- 8. Clôture ----------
if (faire('cloture')) {
  phase('Clôture')
  bilan.cloture = await agent(socle('10-cloture', `Résultats du workflow à reporter dans BILAN.md : ${JSON.stringify({ gabarits: bilan.gabarits?.map((g) => ({ id: g.id, statut: g.statut, passes: g.passes })), jury_final: bilan.jury_final, controle: bilan.controle, amendements: bilan.amendements || [] })}. categorie_id du CDM (table categorie) : ${A.categorie_id ?? 'à lire dans la base de prospection'}. Tu peux commiter et pousser sur la branche de travail.`),
    { label: 'cloture', phase: 'Clôture', schema: SCH_SIMPLE, model: 'sonnet', effort: 'medium' })
}

return bilan
