/*
 * Generated code by Ampersand compiler
 * File:        new-edit-account/new-edit-account.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewEditAccountInterface = concepts.Account & {
  _view_: views.AccountView;
  UserID: concepts.UserID;
  Display_32_name: concepts.UserID;
  Represents: Array<
    concepts.Representative & {
      _view_: views.RepresentativeView;
      Person: concepts.Representative & {
        _view_: views.PersonfullnameView;
      };
      Organization: concepts.Organization & {
        _view_: views.OrgabbrnameView;
      };
      Role_47_function: concepts.FunctionTitle;
      Added: concepts.DateTime;
      Deactivated: concepts.DateTime;
      Roles: Array<
        concepts.Role & {
          _view_: views.RoleView;
        }
      >;
    }
  >;
  Service_32_account: concepts.Organization & {
    _view_: views.OrgabbrnameView;
    Organization: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
    Roles: Array<
      concepts.Role & {
        _view_: views.RoleView;
      }
    >;
  };
  Account_32_roles: Array<
    concepts.Role & {
      _view_: views.RoleView;
    }
  >;
  Last_32_login: concepts.DateTime;
  Subscriptions: Array<
    concepts.Subscription & {
      _view_: undefined;
      Subscription_32_type: concepts.SubscriptionType & {
        _view_: views.SubscriptiontypeView;
      };
      Identifier: concepts.Identifier;
      Role: concepts.Role & {
        _view_: views.RoleView;
      };
      Start_32_date: concepts.DateTime;
      End_32_date: concepts.DateTime;
    }
  >;
  Subscription_32_identifiers_32__40_for_32_testing_41_: Array<concepts.Identifier>;
  Allowed_32_roles: Array<
    concepts.Role & {
      _view_: views.RoleView;
    }
  >;
  Notifications: concepts.Account & {
    _view_: views.AccountView;
    Channels: Array<
      concepts.NotificationChannel & {
        _view_: undefined;
        ID: concepts.NotificationChannel & {
          _view_: undefined;
        };
        Type: concepts.NotificationChannelType & {
          _view_: undefined;
        };
        Email: concepts.Emailaddress;
      }
    >;
    Configs: Array<
      concepts.NotificationConfig & {
        _view_: undefined;
        ID: concepts.NotificationConfig & {
          _view_: undefined;
        };
        Level: concepts.NotificationLevelPreset & {
          _view_: undefined;
        };
        Digest: concepts.DigestType & {
          _view_: undefined;
        };
        Channel: concepts.NotificationChannel & {
          _view_: undefined;
        };
        For_32_project: concepts.Project & {
          _view_: views.ProjectnameView;
        };
        Is_32_default: concepts.NotificationConfig & {
          _view_: undefined;
        };
      }
    >;
  };
};