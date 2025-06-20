/*
 * Generated code by Ampersand compiler
 * File:        edit-codelist-entry/edit-codelist-entry.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditCodelistEntryInterface = concepts.CodelistEntry & {
  _view_: views.ClecodeView;
  List: concepts.Codelist & {
    _view_: views.CodelistnameView;
  };
  Code: concepts.Code;
  Description: concepts.Description;
  Date_32_added: concepts.Date;
  Date_32_removed: concepts.Date;
  Status: concepts.CLEStatus & {
    _view_: undefined;
  };
  Notes: Array<concepts.Note>;
  Reported_32_by: concepts.Organization & {
    _view_: views.OrgabbrnameView;
  };
};