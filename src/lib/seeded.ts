/** Deterministic 0–1 value so animated backgrounds don't mismatch on hydrate. */
export function seeded(index: number, salt = 1): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function seededPercent(index: number, salt = 1): string {
  return `${seeded(index, salt) * 100}%`;
}
