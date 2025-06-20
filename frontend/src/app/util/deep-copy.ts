export function deepCopy<T extends object>(obj: T): T {
  // return Object.assign(obj); // shallow copy, not working
  // return JSON.parse(JSON.stringify(obj)); alternative solution for deep copy
  return window.structuredClone(obj);
}
