// Netteté des photos (actifs.json brut : le chargeur ne garde pas `nettete`). Consigne du cahier : une photo floue
// n'est jamais montrée en grand ni en couverture quand une vue nette du même chantier existe.
import actifsBruts from './client/actifs.json';
const floues = new Set(((actifsBruts as any).actifs ?? actifsBruts).filter((a: any) => a.nettete === 'floue').map((a: any) => String(a.fichier).split('/').pop()));
export const estFloue = (p: string | null | undefined) => !!p && floues.has(p.split('/').pop()!);
export const premiereNette = (photos: string[] | null | undefined, sauf?: string | null) => {
  const l = (photos ?? []).filter((p) => p !== sauf);
  return l.find((p) => !estFloue(p)) ?? l[0] ?? null;
};
