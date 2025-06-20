/*
 * Generated code by Ampersand compiler
 * File:        codelists/codelists.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type CodelistsInterface = Array<
  concepts.Codelist & {
    _view_: views.CodelistnameView;
    Codelist: concepts.Codelist & {
      _view_: undefined;
    };
    Last_32_updated: concepts.Date;
    External: boolean;
    Subset: boolean;
  }
>;