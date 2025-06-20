import convertRMLtoYAML from '@rmlio/yarrrml-parser/lib/yarrrml-generator';
import N3 from 'n3';

export async function rmlToYarrrml(rml: string): Promise<string> {
  if (!rml) return '';

  const parser = new N3.Parser();
  const quads: any = [];

  return new Promise((resolve, reject) => {
    parser.parse(rml, async (err: any, quad: any, prefixes: any) => {
      // console.log(err, quad, prefixes);
      if (quad) {
        quads.push(quad);
      } else if (err) {
        reject(err);
      } else {
        try {
          convertRMLtoYAML(quads, prefixes).then(resolve).catch(reject);
        } catch (e) {
          reject(e);
        }
      }
    });
  });
}
