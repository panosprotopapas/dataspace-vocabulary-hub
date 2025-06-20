export function getLocalName(uri: string): string {
  return uri.split(/[\/#]/).pop() ?? '';
}
