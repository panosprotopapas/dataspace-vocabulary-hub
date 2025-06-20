/*
 * Generated code by Ampersand compiler
 * File:        edit-interface/edit-interface.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditInterfaceInterface = concepts.PF__Interface & {
  _view_: undefined;
  Interface: concepts.PF__Interface & {
    _view_: undefined;
  };
  Is_32_public: boolean;
  Is_32_API: boolean;
  For_32_roles: Array<
    concepts.Role & {
      _view_: views.RoleView;
    }
  >;
};