/*
 * Generated code by Ampersand compiler
 * File:        list-all-roles/list-all-roles.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllRolesInterface = Array<
  concepts.Role & {
    _view_: views.RoleView;
    Role: concepts.Role & {
      _view_: views.RoleView;
    };
    Label: concepts.PF__Label;
  }
>;