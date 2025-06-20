/*
 * Generated code by Ampersand compiler
 * File:        role/role.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type RoleInterface = concepts.Role & {
  _view_: views.RoleView;
  Role: concepts.Role & {
    _view_: views.RoleView;
  };
  In_32_use_32_by: concepts.Role & {
    _view_: views.RoleView;
    Accounts: Array<
      concepts.Account & {
        _view_: views.AccountView;
        Account: concepts.Account & {
          _view_: views.AccountView;
        };
        Represents: Array<
          concepts.Representative & {
            _view_: views.RepresentativeView;
          }
        >;
        Org_32_account: concepts.Organization & {
          _view_: views.OrgabbrnameView;
        };
        Last_32_login: concepts.DateTime;
      }
    >;
    Organizations: Array<
      concepts.Organization & {
        _view_: views.OrgabbrnameView;
        Organization: concepts.Organization & {
          _view_: views.OrgabbrnameView;
        };
      }
    >;
    Subscription_32_types: Array<
      concepts.SubscriptionType & {
        _view_: views.SubscriptiontypeView;
        Subscription_32_type: concepts.SubscriptionType & {
          _view_: views.SubscriptiontypeView;
        };
        Community: concepts.Community & {
          _view_: views.CommunityView;
        };
        Role: concepts.Role & {
          _view_: views.RoleView;
        };
      }
    >;
    Interfaces: Array<
      concepts.PF__Interface & {
        _view_: undefined;
        Interface: concepts.PF__Interface & {
          _view_: undefined;
        };
        Label: concepts.PF__Label;
        Public_63_: boolean;
        API_63_: boolean;
      }
    >;
  };
};