/*
 * Generated code by Ampersand compiler
 * File:        view-account/view-account.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ViewAccountInterface = concepts.Account & {
  _view_: views.AccountView;
  Username: concepts.UserID;
  Display_32_name: concepts.UserID;
  Representative: Array<
    concepts.Representative & {
      _view_: views.RepresentativeView;
      Person: concepts.Representative & {
        _view_: views.PersonfullnameView;
      };
      Organization: concepts.Organization & {
        _view_: views.OrgabbrnameView;
      };
      Role: concepts.FunctionTitle;
      Added: concepts.DateTime;
      Deactivated: concepts.DateTime;
    }
  >;
  Organization: concepts.Organization & {
    _view_: views.OrgabbrnameView;
  };
  Allowed_32_roles: Array<
    concepts.Role & {
      _view_: views.RoleView;
    }
  >;
  Group_32_memberships: Array<
    concepts.GroupMembership & {
      _view_: undefined;
      Group: concepts.Group & {
        _view_: views.GroupnameView;
      };
      Role: concepts.FunctionTitle;
      Started: concepts.DateTime;
      Ended: concepts.DateTime;
      Active_32_group_63_: concepts.Group & {
        _view_: views.GroupactiveView;
      };
      Roles: Array<
        concepts.Role & {
          _view_: views.RoleView;
        }
      >;
    }
  >;
  Subscriptions: Array<
    concepts.Subscription & {
      _view_: undefined;
      Subscription_32_type: concepts.SubscriptionType & {
        _view_: views.SubscriptiontypeView;
      };
      Role: concepts.Role & {
        _view_: views.RoleView;
      };
      Start_32_date: concepts.DateTime;
      End_32_date: concepts.DateTime;
    }
  >;
  Issues: Array<
    concepts.Issue & {
      _view_: views.IssueView;
      _35_: concepts.IssueIID__AI;
      Issue: concepts.Issue & {
        _view_: views.IssueView;
      };
      Is_32_open: boolean;
      Submitted: concepts.Date;
      Assigned_32_to: concepts.Account & {
        _view_: views.AccountView;
      };
    }
  >;
};