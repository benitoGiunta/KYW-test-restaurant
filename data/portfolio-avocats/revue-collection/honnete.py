"""Contrôle d'honnêteté : mentions de marque sur chaque page et extraits de chiffres/promesses à vérifier.
Usage : honnete.py [--resume] <gabarit>...   (LIM=n extraits par gabarit)"""
import os, re, sys, html

R = '/home/user/KYW-test-restaurant/dist/gabarits/'
pat = re.compile(r"(\d+\s?\+|\b\d+\s?ans\b|\d+\s?années|\d+\s?min\b|\d+\s?minutes|\b\d+\s?h\b|\d+\s?heures|\d+\s?jours|délai|gratuit|offert|"
                 r"visioconf|avis\b|★|spécialiste|garanti|succès|taux de réussite|dossiers traités|clients satisfaits|"
                 r"\b(19|20)\d\d\b|€|%)", re.I)
args = [a for a in sys.argv[1:] if not a.startswith('--')]
resume = '--resume' in sys.argv
lim = int(os.environ.get('LIM', '30'))
for g in args:
    base = R + g
    pages = [os.path.join(dp, f) for dp, _, fs in os.walk(base) for f in fs if f.endswith('.html')]
    n = len(pages); ni = mk = sg = il = 0; hits = {}
    for p in pages:
        s = open(p, encoding='utf8').read()
        ni += bool(re.search(r'<meta name="robots" content="noindex', s))
        mk += 'certaines données sont illustratives' in s
        sg += 'kyw-signature' in s
        t = re.sub(r'<script.*?</script>|<style.*?</style>', '', s, flags=re.S)
        t = html.unescape(re.sub(r'<[^>]+>', ' ', t)); t = re.sub(r'\s+', ' ', t)
        il += len(re.findall(r'illustrati', t, re.I))
        if resume:
            continue
        for m in pat.finditer(t):
            ctx = t[max(0, m.start() - 50):m.end() + 40]
            key = ctx[25:85]
            if key not in hits:
                hits[key] = (p.replace(base, ''), ctx)
    print(f'== {g}: pages {n}, noindex {ni}, mention {mk}, kyw-signature {sg}, « illustrati » {il}')
    seen = set(); c = 0
    for key, (p, ctx) in hits.items():
        k2 = re.sub(r'\d', '', key)[:40]
        if k2 in seen:
            continue
        seen.add(k2); c += 1
        if c <= lim:
            print('  ', p, '|', ctx)
    if not resume:
        print('   extraits distincts', c)
