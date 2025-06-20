/*
 * Generated code by Ampersand compiler
 * File:        list-all-interfaces/list-all-interfaces.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllInterfacesInterface = Array<
  concepts.PF__Interface & {
    _view_: undefined;
    Interface: concepts.PF__Interface & {
      _view_: undefined;
    };
    Label: concepts.PF__Label;
    Is_32_public: boolean;
    Is_32_API: boolean;
    Nav_32_items: Array<
      concepts.PF__NavMenuItem & {
        _view_: views.Pf_navmenuitemView;
      }
    >;
    For_32_roles: Array<
      concepts.Role & {
        _view_: views.RoleView;
      }
    >;
  }
>;