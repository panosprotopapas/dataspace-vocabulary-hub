import { last } from 'src/app/util/array';
import { guessStringType, StringType } from './guess-string-type';

/**
 * Look at JSON sample data, and guess the matching ST Element structure.
 */
export function guessJsonStructure(
  json: any,
  options: Options = { includeExamples: true },
): Element {
  const log = (...args: any[]) => {
    // Set true to enable logging for dev
    if (false) console.log(...args);
  };

  log(JSON.stringify(json, null, 2));

  /* Scan the json recursively, and write down the types in `rootResult` */
  let rootResult: Result = {
    types: new Set(),
    stringTypes: new Set(),
    numberIsInteger: true,
    arrayChildTypes: new Set(),
    arrayMinChildren: null,
    optional: false,
    children: {},
  };
  scan(json, [], rootResult, []);
  log(
    JSON.stringify(
      rootResult,
      (_key, value) => (value instanceof Set ? [...value] : value),
      2,
    ),
  );

  /* Convert to Element structure */
  const rootElem = blankElement();
  convertToElement(rootResult, 'root', rootElem, options);
  log(JSON.stringify(rootElem, null, 2));

  return rootElem;
}

/* Scan the json recursively, and write down the types in `rootResult` */
function scan(
  json: any,
  jsonPath: (string | number)[],
  rootResult: Result,
  resultsPath: string[],
) {
  let target = get(json, jsonPath);

  let result = getResult(rootResult, resultsPath);
  if (!result) {
    result = {
      types: new Set(),
      stringTypes: new Set(),
      numberIsInteger: true,
      arrayChildTypes: new Set(),
      arrayMinChildren: null,
      optional: false,
      children: {},
    };
    getResult(rootResult, resultsPath.slice(0, -1)).children[
      last(resultsPath)
    ] = result;
  }

  result.types.add(getType(target));
  if (getType(target) === 'array') {
    result.arrayMinChildren = Math.min(
      target.length,
      result.arrayMinChildren ?? Number.MAX_VALUE,
    );

    for (let i = 0; i < target.length; i++) {
      result.arrayChildTypes.add(getType(target[i]));
      scan(json, [...jsonPath, i], rootResult, [...resultsPath, '*']);
    }
  } else if (getType(target) == 'object') {
    for (let key in target) {
      scan(json, [...jsonPath, key], rootResult, [...resultsPath, key]);
    }

    // Check for optional keys
    for (let key in getResult(rootResult, resultsPath).children) {
      if (target[key] === undefined) {
        getResult(rootResult, resultsPath).children[key].optional = true;
      }
    }
  } else {
    // For primitive types, record example value
    if (result.exampleValue === undefined && target) {
      result.exampleValue = target + '';
    }

    // For string type, try to see if string is a date, time, etc
    if (typeof target == 'string') {
      result.stringTypes.add(guessStringType(target));
    }

    // For number type, check if integer always
    if (typeof target == 'number') {
      if (!Number.isInteger(target)) {
        result.numberIsInteger = false;
      }
    }
  }
}

function getType(target: any): ResultType {
  if (Array.isArray(target)) {
    return 'array';
  } else if (typeof target == 'string') {
    return 'string';
  } else if (typeof target == 'number') {
    return 'number';
  } else if (typeof target == 'boolean') {
    return 'boolean';
  } else if (target === null) {
    return 'null';
  } else if (typeof target == 'object') {
    return 'object';
  }
  throw 'unknown type: ' + target;
}

function get(json: any, jsonPath: (string | number)[]) {
  let target = json;
  for (let step of jsonPath) {
    target = target[step];
  }
  return target;
}
function getResult(rootResult: Result, resultsPath: string[]) {
  let target = rootResult;
  for (let step of resultsPath) {
    target = target.children[step];
  }
  return target;
}

function blankElement(): Element {
  return {
    name: '',
    type: 'mixed',
    min: 0,
    max: 0,
    children: [],
  };
}

/* Convert Result to Element structure */
function convertToElement(
  result: Result,
  name: string,
  element: Element,
  options: Options,
) {
  /* Defaults, sometimes overwritten below */
  element.name = name;
  element.type = result.types.size == 1 ? [...result.types][0] : 'mixed';
  if (
    element.type == 'string' &&
    result.stringTypes.size == 1 &&
    [...result.stringTypes][0] != 'http://www.w3.org/2001/XMLSchema#string'
  ) {
    element.stringType = [...result.stringTypes][0];
  }
  if (element.type == 'number' && result.numberIsInteger) {
    element.numberIsInteger = true;
  }
  element.min = result.optional ? 0 : 1;
  element.max = 1;
  if (options.includeExamples) element.exampleValue = result.exampleValue;

  if (result.types.has('array')) {
    /**
     * Flatten arrays, since ST Element doesn't have them.
     */
    if (
      result.arrayChildTypes.has('array') ||
      result.arrayChildTypes.has('object')
    ) {
      convertToElement(result.children['*'], name, element, options);
      element.type = result.types.size == 1 ? 'array' : 'mixed';
    } else {
      // Special case, only primitive values directly in array
      element.type =
        result.arrayChildTypes.size == 1
          ? [...result.arrayChildTypes][0]
          : 'mixed';
    }

    // If every array here in example had some items, set min to 1. But only if not optional.
    if (
      result.arrayMinChildren !== null &&
      result.arrayMinChildren > 0 &&
      !result.optional
    ) {
      element.min = 1;
    } else {
      element.min = 0;
    }
    element.max = 'n';
  } else if (result.types.has('object')) {
    element.type = result.types.size == 1 ? 'object' : 'mixed';

    for (let childName in result.children) {
      let childElem = blankElement();
      element.children.push(childElem);
      convertToElement(
        result.children[childName],
        childName,
        childElem,
        options,
      );
    }
  }
}

interface Options {
  includeExamples: boolean;
}

/** Intermediate type analysis result */
interface Result {
  /** What types we saw at this path in the sample data */
  types: Set<ResultType>;
  /** If type is string, the guessed type of string, like, date, time decimal etc */
  stringTypes: Set<StringType>;
  /** If type is number, this is true if it was always integer, never a float/decimal */
  numberIsInteger: boolean;
  /** If type is array, the types we saw for any children */
  arrayChildTypes: Set<ResultType>;
  /** The minimum number of children we saw */
  arrayMinChildren: null | number;
  /** If a value was somethimes undefined at this path, `optional` will be true */
  optional: boolean;
  /** The child results */
  children: { [key: string]: Result };
  /** An example of a value that was seen at this path */
  exampleValue?: string;
}
type ResultType = 'array' | 'object' | 'string' | 'number' | 'boolean' | 'null';

/** Guessed Element type that closely matches the STH Element data type */
export type Element = {
  name: string;
  type: ResultType | 'mixed';
  stringType?: StringType;
  numberIsInteger?: true;
  min: number;
  max: number | 'n';
  children: Element[];
  exampleValue?: string;
};
