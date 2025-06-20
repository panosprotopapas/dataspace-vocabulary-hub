export function isEllipsisActive(elem: HTMLElement): boolean {
  return elem.offsetWidth < elem.scrollWidth;
}
