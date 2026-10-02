/** Stable precision prevents SVG geometry differences between server and browser. */
export function roundCoordinate(value: number) {
  return Number(value.toFixed(3));
}
