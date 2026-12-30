export const angle = (i, n, depart = -90, etendue = 360) => {
  const pas = etendue >= 360 ? 360 / n : etendue / Math.max(1, n - 1);
  return `--a:${(depart + i * pas).toFixed(2)}deg`;
};
