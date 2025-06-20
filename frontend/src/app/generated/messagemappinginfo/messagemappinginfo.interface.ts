/*
 * Generated code by Ampersand compiler
 * File:        messagemappinginfo/messagemappinginfo.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type MessagemappinginfoInterface = concepts.MessageMapping & {
  _view_: views.MessagemappingdefaultView;
  sourceMessage: concepts.Message & {
    _view_: views.MessageView;
  };
  targetMessage: concepts.Message & {
    _view_: views.MessageView;
  };
  elementMappings: Array<
    concepts.ElementMapping & {
      _view_: views.ElementmappingdefaultView;
      sourceElement: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      targetElement: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
    }
  >;
};