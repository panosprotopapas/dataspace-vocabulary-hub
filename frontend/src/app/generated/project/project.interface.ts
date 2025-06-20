/*
 * Generated code by Ampersand compiler
 * File:        project/project.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ProjectInterface = concepts.Project & {
  _view_: views.ProjectnameView;
  labels: Array<
    concepts.LabelObject & {
      _view_: views.LabelobjectView;
      id: concepts.LabelObject & {
        _view_: views.LabelobjectView;
      };
      label: concepts.Label;
      description: concepts.Description;
      color: concepts.Color;
    }
  >;
};