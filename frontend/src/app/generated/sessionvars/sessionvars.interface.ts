/*
 * Generated code by Ampersand compiler
 * File:        sessionvars/sessionvars.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type SessionvarsInterface = concepts.SESSION & {
  _view_: views.SessionView;
  sessionAccount: concepts.Account & {
    _view_: views.AccountView;
  };
  sessionUserid: concepts.UserID;
  sessionAllowedRoles: Array<
    concepts.Role & {
      _view_: views.RoleView;
    }
  >;
  accDisplayName: concepts.UserID;
  accessibleInterfaces: Array<
    concepts.PF__Interface & {
      _view_: undefined;
    }
  >;
  groupMemberships: Array<
    concepts.GroupMembership & {
      _view_: undefined;
      group: concepts.Group & {
        _view_: views.GroupnameView;
      };
      isActive: boolean;
      roles: Array<
        concepts.Role & {
          _view_: views.RoleView;
        }
      >;
    }
  >;
};