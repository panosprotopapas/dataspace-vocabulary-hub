/**
 * Convert string to valid xml element name by replacing invalid chars.
 * @see https://www.w3schools.com/xml/xml_elements.asp
 */
export function stringToXmlName(input: string): string {
  // Replace invalid characters with underscores
  let xmlName = input.replace(/[^a-zA-Z0-9._-]/g, '_');

  // Ensure the name starts with a letter or underscore
  if (!/^[a-zA-Z_]/.test(xmlName)) {
    xmlName = '_' + xmlName;
  }

  // Ensure the name does not start with "xml" (case-insensitive)
  if (/^xml/i.test(xmlName)) {
    xmlName = '_' + xmlName;
  }

  return xmlName;
}
