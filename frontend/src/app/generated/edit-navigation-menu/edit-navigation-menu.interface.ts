/*
 * Generated code by Ampersand compiler
 * File:        edit-navigation-menu/edit-navigation-menu.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditNavigationMenuInterface = Array<
  concepts.PF__NavMenuItem & {
    _view_: views.Pf_navmenuitemView;
    Label: concepts.PF__Label;
    Parent: concepts.PF__NavMenuItem & {
      _view_: views.Pf_navmenuitemView;
    };
    Items: Array<
      concepts.PF__NavMenuItem & {
        _view_: views.Pf_navmenuitemView;
        Item: concepts.PF__NavMenuItem & {
          _view_: undefined;
        };
        Order: concepts.PF__SeqNr;
        Visible: boolean;
        Label: concepts.PF__Label;
        Roles: Array<
          concepts.Role & {
            _view_: views.RoleView;
          }
        >;
      }
    >;
    Interface_32_ref: concepts.PF__Interface & {
      _view_: undefined;
    };
    Url: concepts.PF__URL;
    Roles: Array<
      concepts.Role & {
        _view_: views.RoleView;
      }
    >;
  }
>;