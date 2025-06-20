import { marked } from 'marked';

export function stripHtmlTags(input: string): string {
  if (!input) return '';

  return input.replace(/(<([^>]+)>)/gi, ' ');
}

export function stripMarkdown(input: string): string {
  if (!input) return '';

  return stripHtmlTags(marked(input));
}

export function toPascalCase(input: string): string {
  return input
    .replace(/(\w)([\w\-]*)/g, (g0, g1, g2) => g1.toUpperCase() + g2)
    .replace(/\s/g, ''); // remove whitespace
}

/** Shorten string with dots in the middle */
export function shortenWithDots(input: string, maxLength: number): string {
  // Check if the input string needs shortening
  if (input.length <= maxLength) {
    return input;
  }

  // Length of the part to show from the beginning and the end
  const partLength = Math.floor((maxLength - 3) / 2);

  // Extract the beginning and end parts of the string
  const beginning = input.substring(0, partLength);
  const end = input.substring(input.length - partLength);

  // Combine with dots in the middle
  return `${beginning}...${end}`;
}

export function upperCaseFirst(string: string): string {
  if (string.length == 0) {
    return string;
  }

  return string.substr(0, 1).toLocaleUpperCase() + string.substr(1);
}

export function generateShortId() {
  const firstPart = (Math.random() * 46656) | 0;
  const secondPart = (Math.random() * 46656) | 0;
  return (
    ('000' + firstPart.toString(36)).slice(-3) +
    ('000' + secondPart.toString(36)).slice(-3)
  );
}
