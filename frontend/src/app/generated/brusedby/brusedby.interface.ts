/*
 * Generated code by Ampersand compiler
 * File:        brusedby/brusedby.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type BrusedbyInterface = concepts.BusinessRule & {
  _view_: views.BridView;
  messageModels: Array<
    concepts.Element & {
      _view_: views.ElementdefaultView;
      Element: concepts.Element & {
        _view_: views.ElementpathView;
      };
      Part_32_of_32_message: concepts.Message & {
        _view_: views.MessageView;
      };
    }
  >;
};