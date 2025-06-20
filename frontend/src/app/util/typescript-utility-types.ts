/**
 * Only pick those those properties where the value is of type V.
 *
 * interface A {
 *    a: number;
 *    b: string
 * }
 *
 * type B = PickByType<A, string> // { b: string }
 */
export type PickByType<T, V> = {
  [P in keyof T as T[P] extends V | undefined ? P : never]: T[P];
};

/**
 * interface A {
 *    a: number;
 *    b: string;
 *    c: string;
 * }
 *
 * type B = KeysWithType<A, string> // 'b' | 'c'
 */
export type KeysWithType<T, V> = keyof PickByType<T, V>;

export function assertUnreachable(x: never): never {
  throw new Error(`This case is unhandled: ${x}.`);
}
