/**
 * Return first item from array
 */
export function first<T>(array: T[]): T {
  return array[0];
}

/**
 * Return last item from array
 */
export function last<T>(array: T[]): T {
  return array[array.length - 1];
}

/**
 * Return a reversed copy of array (other than array.reverse, which modifies)
 */
export function reverse<T>(array: T[]): T[] {
  const result = [...array];
  result.reverse();
  return result;
}

/**
 * Remove duplicates from array using strict === comparison
 * Usage: myArray.filter(unique)
 */
export function unique<A>(value: A, index: number, self: A[]): boolean {
  return self.indexOf(value) === index;
}

/**
 * Return a range of integers
 * Example: range(3) // [0, 1, 2]
 * Example: range(3, 2) // [2, 3, 4]
 */
export function range(
  size: number,
  startAt: number = 0,
): ReadonlyArray<number> {
  return Array.from(Array(size).keys()).map((i) => i + startAt);
}

/**
 * Move item in array one position up or down, when possible.
 */
export function move<T>(array: T[], item: T, direction: 'up' | 'down') {
  const index = array.indexOf(item);
  if (index === -1) return;
  if (direction == 'up' && index > 0) {
    array.splice(index, 1);
    array.splice(index - 1, 0, item);
  }
  if (direction == 'down' && index < array.length - 1) {
    array.splice(index, 1);
    array.splice(index + 1, 0, item);
  }
}

/**
 * Move item in array.
 */
export function relocate<T>(
  array: T[],
  sourceIndex: number,
  targetIndex: number,
) {
  const item = array.splice(sourceIndex, 1)[0];

  if (targetIndex > sourceIndex) {
    targetIndex -= 1;
  }

  array.splice(targetIndex, 0, item);
}

/**
 * Only return true if val is not null or undefined.
 * Return type is correct
 *
 * usage: [1, null, 2, undefined].filter(removeNullish) // return type: number[]
 */
export function removeNullish<T>(val: T): val is NonNullable<T> {
  return val !== null && val !== undefined;
}

/**
 * Only return true if val is not falsy.
 *
 * usage: ['a', null, 'b', '', undefined].filter(removeNullish) // return type: string[]
 */
export function removeFalsy<T>(val: T): val is NonNullable<T> {
  return !!val;
}

/**
 * Add an item to an array if it's not in there, remove it otherwise
 */
export function toggle<T>(array: T[], item: T) {
  if (array.includes(item)) {
    array.splice(array.indexOf(item), 1);
  } else {
    array.push(item);
  }
}
