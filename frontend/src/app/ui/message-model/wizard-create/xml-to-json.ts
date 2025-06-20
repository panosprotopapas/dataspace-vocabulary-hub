/**
 * Convert XML string to json-like structure.
 * 
 * Key Features:
    Element Nodes: Converted to objects with their child nodes as properties.
    Attributes: Stored the same way as child nodes.
    Text Nodes: Converted to string values.
    Multiple Elements / attributes with Same Name: Automatically converted to arrays.
 */
export function xmlStringToJson(xmlString: string) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, 'text/xml');
  return xmlToJson(xmlDoc.documentElement);
}

function xmlToJson(xml: Node): any {
  // Create the return object
  let obj: any = {};

  if (xml.nodeType === Node.ELEMENT_NODE) {
    const element = xml as Element;
    // Handle attributes
    if (element.attributes.length > 0) {
      for (let i = 0; i < element.attributes.length; i++) {
        const attribute = element.attributes[i];
        obj[attribute.nodeName] = attribute.nodeValue;
      }
    }
  } else if (xml.nodeType === Node.TEXT_NODE) {
    return (xml as Text).nodeValue?.trim() ?? '';
  }

  // Handle child nodes
  if (xml.hasChildNodes()) {
    for (let i = 0; i < xml.childNodes.length; i++) {
      const item = xml.childNodes[i];
      const nodeName = item.nodeName;

      if (nodeName === '#text') {
        const content = item.textContent?.trim();
        if (content) {
          if (xml.childNodes.length === 1) {
            return content;
          } else {
            obj['#text'] = content;
          }
        }
      } else {
        if (typeof obj[nodeName] === 'undefined') {
          obj[nodeName] = xmlToJson(item);
        } else {
          if (!Array.isArray(obj[nodeName])) {
            const old = obj[nodeName];
            obj[nodeName] = [old];
          }
          obj[nodeName].push(xmlToJson(item));
        }
      }
    }
  }

  return obj;
}
