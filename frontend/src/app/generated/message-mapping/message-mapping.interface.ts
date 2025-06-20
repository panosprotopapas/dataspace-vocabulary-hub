/*
 * Generated code by Ampersand compiler
 * File:        message-mapping/message-mapping.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type MessageMappingInterface = concepts.MessageMapping & {
  _view_: views.MessagemappingdefaultView;
  Mapping_32_specification: concepts.MessageMapping & {
    _view_: views.MessagemappingdefaultView;
  };
  Source_32_message: concepts.Message & {
    _view_: views.MessageView;
  };
  Target_32_message: concepts.Message & {
    _view_: views.MessageView;
  };
  Element_32_mapping: Array<
    concepts.ElementMapping & {
      _view_: views.ElementmappingdefaultView;
      Source_32_element: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      Target_32_element: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      Annotations: Array<concepts.Description>;
    }
  >;
};