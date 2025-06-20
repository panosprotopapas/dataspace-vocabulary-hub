/**
 * Guess XML type for CSV value
 * https://www.ibm.com/docs/en/jfsm/1.1.2.1?topic=queries-xsd-data-types
 *
 * You should keep this in sync with:
 * backend/src/SemanticTreehouse/FIT/Wizard/AbstractAdapter.php getStringType
 */
export function guessStringType(target: string): StringType {
  // DateTime ISO-8601 format
  if (
    /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(([+-]\d\d:\d\d)|Z)?$/i.test(target)
  ) {
    return 'http://www.w3.org/2001/XMLSchema#dateTime';
  }

  // Date like YYYY-MM-DD with separators being `-` or `/`
  if (/^\d{4}[-\/]\d{2}[-\/]\d{2}$/.test(target)) {
    return 'http://www.w3.org/2001/XMLSchema#date';
  }

  // Time like HH:MM:SS
  if (/^\d{2}:\d{2}:\d{2}$/.test(target)) {
    return 'http://www.w3.org/2001/XMLSchema#time';
  }

  // Integer
  if (/^-?\d+$/.test(target)) {
    return 'http://www.w3.org/2001/XMLSchema#integer';
  }

  // Decimal
  if (/^-?(\d+(\.\d*)?|\.\d+)$/.test(target)) {
    return 'http://www.w3.org/2001/XMLSchema#decimal';
  }

  // URI
  try {
    const url = new URL(target);
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      return 'http://www.w3.org/2001/XMLSchema#anyURI';
    }
  } catch (e) {}

  return 'http://www.w3.org/2001/XMLSchema#string';
}

export type StringType =
  | 'http://www.w3.org/2001/XMLSchema#dateTime'
  | 'http://www.w3.org/2001/XMLSchema#date'
  | 'http://www.w3.org/2001/XMLSchema#time'
  | 'http://www.w3.org/2001/XMLSchema#integer'
  | 'http://www.w3.org/2001/XMLSchema#decimal'
  | 'http://www.w3.org/2001/XMLSchema#anyURI'
  | 'http://www.w3.org/2001/XMLSchema#string';
