/*
 * Generated code by Ampersand compiler
 * File:        pf-allroles/pf-allroles.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type PfAllrolesInterface = Array<
  concepts.Role & {
    _view_: views.RoleView;
    id: concepts.Role & {
      _view_: views.RoleView;
    };
    label: concepts.PF__Label;
  }
>;