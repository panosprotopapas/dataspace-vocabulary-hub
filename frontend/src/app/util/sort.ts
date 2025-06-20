/**
 * This function sort two values. Numeric values first (ascending), then string values (ascending)
 * E.g. ['a', 1, 3, 'b', 0] --> [0, 1, 3, 'a', 'b']
 */
export function sortAlphanum(a: number | string, b: number | string): number {
  if (typeof a === 'string' && typeof b === 'string') {
    return a.localeCompare(b);
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  if (typeof a === 'number') {
    return -1;
  }
  return 1;
}

export function sortNullLast(a: number | null, b: number | null): number {
  if (a === null && b === null) {
    return 0; // unchanged
  }
  if (a === null) {
    return 1;
  }
  if (b === null) {
    return -1;
  }
  return a - b;
}

/**
 * This function sort semantic versions like '3.2.6'.
 * Versions with more parts come after shorter ones, all else being equal: ['1.2', '1.2.1']
 * Empty strings / null are sorted first.
 *
 * Use like ['2.1', '1.2'].sort(sortSemanticVersions)
 */
export function sortSemanticVersions(
  a: string | null,
  b: string | null,
): number {
  // 1. Split the strings into their parts.
  const a1 = a ? a.split('.') : [];
  const b1 = b ? b.split('.') : [];

  // 2. Contingency in case there's a 4th or 5th version
  const len = Math.min(a1.length, b1.length);

  // 3. Look through each version number and compare.
  for (let i = 0; i < len; i++) {
    const a2 = +a1[i] || 0;
    const b2 = +b1[i] || 0;

    if (a2 !== b2) {
      return a2 > b2 ? 1 : -1;
    }
  }

  // 4. We hit this if the all checked versions so far are equal
  return a1.length - b1.length;
}
