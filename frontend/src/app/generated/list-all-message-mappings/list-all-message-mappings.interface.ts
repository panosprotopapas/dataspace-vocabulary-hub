/*
 * Generated code by Ampersand compiler
 * File:        list-all-message-mappings/list-all-message-mappings.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllMessageMappingsInterface = Array<
  concepts.MessageMapping & {
    _view_: views.MessagemappingdefaultView;
    Mapping_32_specification: concepts.MessageMapping & {
      _view_: views.MessagemappingdefaultView;
    };
    Project: concepts.Project & {
      _view_: views.ProjectnameView;
    };
    Source_32_message: concepts.Message & {
      _view_: views.MessageView;
    };
    Target_32_message: concepts.Message & {
      _view_: views.MessageView;
    };
  }
>;