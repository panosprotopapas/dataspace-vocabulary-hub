/*
 * Generated code by Ampersand compiler
 * File:        updatetree/updatetree.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type UpdatetreeInterface = concepts.Element & {
  _view_: views.ElementdefaultView;
  id: concepts.Element & {
    _view_: views.ElementdefaultView;
  };
  name: concepts.Name;
  label: concepts.Name;
  ns: concepts.URI;
  propertyUri: concepts.URI;
  classUri: concepts.URI;
  baseDatatypeUri: concepts.URI;
  jsonPointer: concepts.Path;
  min: concepts.Multiplicity;
  max: concepts.Multiplicity;
  seqNr: concepts.SeqNr;
  attr: boolean;
  isRef: boolean;
  refTo: concepts.Message & {
    _view_: views.MessageView;
  };
  gdprFlag: boolean;
  locked: boolean;
  parent: concepts.Element & {
    _view_: views.ElementdefaultView;
  };
  visible: boolean;
  children: Array<
    concepts.Element & {
      _view_: views.ElementdefaultView;
      id: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      name: concepts.Name;
      label: concepts.Name;
      definition: concepts.Definition;
      ns: concepts.URI;
      propertyUri: concepts.URI;
      classUri: concepts.URI;
      baseDatatypeUri: concepts.URI;
      jsonPointer: concepts.Path;
      min: concepts.Multiplicity;
      max: concepts.Multiplicity;
      seqNr: concepts.SeqNr;
      isAttribute: boolean;
      visible: boolean;
      businessRule: Array<
        concepts.BusinessRule & {
          _view_: views.BridView;
        }
      >;
      restriction: Array<concepts.Restriction>;
      codelist: Array<
        concepts.Codelist & {
          _view_: views.CodelistnameView;
        }
      >;
      allowedValue: Array<concepts.Value>;
      fixedValue: concepts.Value;
      minInclusive: concepts.Float;
      maxInclusive: concepts.Float;
      minExclusive: concepts.Float;
      maxExclusive: concepts.Float;
      totalDigits: concepts.Integer;
      fractionDigits: concepts.Integer;
      minLength: concepts.Integer;
      maxLength: concepts.Integer;
      exactLength: concepts.Integer;
      textPattern: concepts.Regex;
      exampleValue: Array<concepts.Value>;
      note: Array<concepts.Note>;
      gdprFlag: boolean;
      gdprNote: concepts.Note;
    }
  >;
};