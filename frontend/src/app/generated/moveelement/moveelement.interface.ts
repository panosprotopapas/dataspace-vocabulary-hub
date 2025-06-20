/*
 * Generated code by Ampersand compiler
 * File:        moveelement/moveelement.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type MoveelementInterface = concepts.Element & {
  _view_: views.ElementdefaultView;
  elmIsSubOf: concepts.Element & {
    _view_: views.ElementdefaultView;
  };
};