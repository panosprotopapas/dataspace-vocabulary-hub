import { guessStringType } from './guess-string-type';

describe('guessStringType', () => {
  it('Integer', () => {
    expect(guessStringType('234234')).toEqual(
      'http://www.w3.org/2001/XMLSchema#integer',
    );
  });

  it('Decimal', () => {
    expect(guessStringType('234234.234')).toEqual(
      'http://www.w3.org/2001/XMLSchema#decimal',
    );
  });

  it('URL', () => {
    expect(
      guessStringType(
        'http://localhost:4200/taxonomy/Taxonomy_3a835719-90fd-4214-8363-787736b8a914',
      ),
    ).toEqual('http://www.w3.org/2001/XMLSchema#anyURI');
  });

  it('Date', () => {
    expect(guessStringType('2024-08-22')).toEqual(
      'http://www.w3.org/2001/XMLSchema#date',
    );
  });

  it('Date with /', () => {
    expect(guessStringType('2024/08/22')).toEqual(
      'http://www.w3.org/2001/XMLSchema#date',
    );
  });

  it('Time', () => {
    expect(guessStringType('21:11:03')).toEqual(
      'http://www.w3.org/2001/XMLSchema#time',
    );
  });

  it('Time without seconds not supported', () => {
    expect(guessStringType('21:11')).toEqual(
      'http://www.w3.org/2001/XMLSchema#string',
    );
  });

  it('String', () => {
    expect(guessStringType('generic string')).toEqual(
      'http://www.w3.org/2001/XMLSchema#string',
    );
  });

  it('Datetime with milliseconds allowed', () => {
    expect(guessStringType('2024-08-22T13:12:58.777Z')).toEqual(
      'http://www.w3.org/2001/XMLSchema#dateTime',
    );
  });

  it('Datetime without timezone allowed', () => {
    expect(guessStringType('2024-08-22T13:12:58')).toEqual(
      'http://www.w3.org/2001/XMLSchema#dateTime',
    );
  });

  it('Datetime without seconds not allowed', () => {
    expect(guessStringType('2024-08-22T13:12')).toEqual(
      'http://www.w3.org/2001/XMLSchema#string',
    );
  });
});
