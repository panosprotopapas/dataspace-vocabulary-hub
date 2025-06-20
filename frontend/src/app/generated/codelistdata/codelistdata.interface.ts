/*
 * Generated code by Ampersand compiler
 * File:        codelistdata/codelistdata.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type CodelistdataInterface = concepts.Codelist & {
  _view_: views.CodelistnameView;
  id: concepts.Codelist & {
    _view_: views.CodelistnameView;
  };
  name: concepts.CLName;
  note: concepts.Note;
  externalUrl: concepts.URL;
  lastUpdate: concepts.Date;
  isExternal: boolean;
  isSubset: boolean;
  isUnionOf: Array<
    concepts.Codelist & {
      _view_: undefined;
    }
  >;
  codes: Array<
    concepts.CodelistEntry & {
      _view_: views.ClecodeView;
      id: concepts.CodelistEntry & {
        _view_: views.ClecodeView;
      };
      code: concepts.Code;
      description: concepts.Description;
      dateAdded: concepts.Date;
      dateRemoved: concepts.Date;
      status: concepts.CLEStatus & {
        _view_: undefined;
      };
      notes: Array<concepts.Note>;
    }
  >;
};