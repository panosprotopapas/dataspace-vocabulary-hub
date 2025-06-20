import { guessJsonStructure as _guessJsonStructure } from './guess-json-structure';

function guessJsonStructure(json: any) {
  // Don't include exampleValue, makes tests shorter and easier to read
  // Only return children by default to make tests shorter
  return _guessJsonStructure(json, { includeExamples: false }).children;
}

describe('guessJsonStructure', () => {
  it('string type', () => {
    expect(guessJsonStructure({ city: 'utrecht' })).toEqual([
      { name: 'city', type: 'string', min: 1, max: 1, children: [] },
    ]);
  });

  it('number type', () => {
    expect(guessJsonStructure({ age: 3.1 })).toEqual([
      { name: 'age', type: 'number', min: 1, max: 1, children: [] },
    ]);
  });

  it('integer type', () => {
    expect(guessJsonStructure({ age: 3 })).toEqual([
      {
        name: 'age',
        type: 'number',
        numberIsInteger: true,
        min: 1,
        max: 1,
        children: [],
      },
    ]);
  });

  it('null type', () => {
    expect(guessJsonStructure({ age: null })).toEqual([
      { name: 'age', type: 'null', min: 1, max: 1, children: [] },
    ]);
  });

  it('mixed (null or number) type', () => {
    expect(guessJsonStructure([{ age: null }, { age: 3 }])).toEqual([
      { name: 'age', type: 'mixed', min: 1, max: 1, children: [] },
    ]);
  });

  it("Array should be flattened (since Element doesn't support arrays)", () => {
    expect(
      guessJsonStructure([
        {
          city: 'utrecht',
        },
        {
          city: 'groningen',
        },
      ]),
    ).toEqual([{ name: 'city', type: 'string', min: 1, max: 1, children: [] }]);

    expect(guessJsonStructure({ city: 'utrecht' })).toEqual([
      { name: 'city', type: 'string', min: 1, max: 1, children: [] },
    ]);
  });

  it('Mixed type on base level', () => {
    expect(guessJsonStructure([{ city: 'utrecht' }, { city: 3.1 }])).toEqual([
      { name: 'city', type: 'mixed', min: 1, max: 1, children: [] },
    ]);
  });

  it('Mixed type on deeper level', () => {
    expect(
      guessJsonStructure([
        {
          city: {
            name: 'Utrecht',
            age: 200,
          },
        },
        {
          city: {
            name: 'Utrecht',
          },
        },
      ]),
    ).toEqual([
      {
        name: 'city',
        type: 'object',
        min: 1,
        max: 1,
        children: [
          { name: 'name', type: 'string', min: 1, max: 1, children: [] },
          {
            name: 'age',
            type: 'number',
            numberIsInteger: true,
            min: 0,
            max: 1,
            children: [],
          },
        ],
      },
    ]);
  });

  it('array of primitive types', () => {
    expect(
      guessJsonStructure({
        cities: ['utrecht', 'groningen'],
      }),
    ).toEqual([
      { name: 'cities', type: 'string', min: 1, max: 'n', children: [] },
    ]);
  });

  it('array of mixed primitive types', () => {
    expect(
      guessJsonStructure({
        cities: ['utrecht', 'groningen', 3],
      }),
    ).toEqual([
      { name: 'cities', type: 'mixed', min: 1, max: 'n', children: [] },
    ]);
  });

  it('optional values should have `min: 0`', () => {
    expect(
      guessJsonStructure([
        {
          age: 3,
          cities: [{ name: 'utrecht', hasCanals: true }, { name: 'Groningen' }],
          street: 'weg',
        },
        {
          age: 4,
        },
      ]),
    ).toEqual([
      {
        name: 'age',
        type: 'number',
        numberIsInteger: true,
        min: 1,
        max: 1,
        children: [],
      },
      {
        name: 'cities',
        type: 'array',
        min: 0,
        max: 'n',
        children: [
          {
            name: 'name',
            type: 'string',
            min: 1,
            max: 1,
            children: [],
          },
          {
            name: 'hasCanals',
            type: 'boolean',
            min: 0,
            max: 1,
            children: [],
          },
        ],
      },
      {
        name: 'street',
        type: 'string',
        min: 0,
        max: 1,
        children: [],
      },
    ]);
  });

  it('Array that always has some values should have min: 1`', () => {
    expect(
      guessJsonStructure([
        {
          cities: [{ name: 'utrecht' }, { name: 'Groningen' }],
        },
        {
          cities: [{ name: 'utrecht' }, { name: 'Groningen' }],
        },
      ]),
    ).toEqual([
      {
        name: 'cities',
        type: 'array',
        min: 1,
        max: 'n',
        children: [
          {
            name: 'name',
            type: 'string',
            min: 1,
            max: 1,
            children: [],
          },
        ],
      },
    ]);
  });

  it('Array that is sometimes empty should have min: 0`', () => {
    expect(
      guessJsonStructure([
        {
          cities: [{ name: 'utrecht' }, { name: 'Groningen' }],
        },
        {
          cities: [],
        },
      ]),
    ).toEqual([
      {
        name: 'cities',
        type: 'array',
        min: 0,
        max: 'n',
        children: [
          {
            name: 'name',
            type: 'string',
            min: 1,
            max: 1,
            children: [],
          },
        ],
      },
    ]);
  });

  it('Array that is optional should have min: 0`', () => {
    expect(
      guessJsonStructure([
        {
          cities: [{ name: 'utrecht' }, { name: 'Groningen' }],
        },
        {
          cities: [{ name: 'utrecht' }, { name: 'Groningen' }],
        },
        {},
      ]),
    ).toEqual([
      {
        name: 'cities',
        type: 'array',
        min: 0,
        max: 'n',
        children: [
          {
            name: 'name',
            type: 'string',
            min: 1,
            max: 1,
            children: [],
          },
        ],
      },
    ]);
  });

  it('Should detect some string types', () => {
    expect(
      guessJsonStructure([
        {
          age: '3',
          date: '2024-08-19',
          time: '09:00:00',
          dateTime: '2024-08-22T13:12:58.777Z',
        },
      ]),
    ).toEqual([
      {
        name: 'age',
        type: 'string',
        min: 1,
        max: 1,
        children: [],
        stringType: 'http://www.w3.org/2001/XMLSchema#integer',
      },
      {
        name: 'date',
        type: 'string',
        min: 1,
        max: 1,
        children: [],
        stringType: 'http://www.w3.org/2001/XMLSchema#date',
      },
      {
        name: 'time',
        type: 'string',
        min: 1,
        max: 1,
        children: [],
        stringType: 'http://www.w3.org/2001/XMLSchema#time',
      },
      {
        name: 'dateTime',
        type: 'string',
        min: 1,
        max: 1,
        children: [],
        stringType: 'http://www.w3.org/2001/XMLSchema#dateTime',
      },
    ]);
  });

  it('Only detect string type if every value matches', () => {
    expect(
      guessJsonStructure([
        {
          age: '3',
        },
        {
          age: 'hello',
        },
      ]),
    ).toEqual([
      {
        name: 'age',
        type: 'string',
        min: 1,
        max: 1,
        children: [],
      },
    ]);
  });

  it('Root as object should be 1..1', () => {
    expect(
      _guessJsonStructure({ name: 'henk' }, { includeExamples: false }),
    ).toEqual({
      name: 'root',
      type: 'object',
      min: 1,
      max: 1,
      children: [
        {
          name: 'name',
          type: 'string',
          min: 1,
          max: 1,
          children: [],
        },
      ],
    });
  });

  it('Root as array should be 1..n', () => {
    expect(_guessJsonStructure([{}], { includeExamples: false })).toEqual({
      name: 'root',
      type: 'array',
      min: 1,
      max: 'n',
      children: [],
    });
  });
});
