/*
 * Generated code by Ampersand compiler
 * File:        view-organization/view-organization.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ViewOrganizationInterface = concepts.Organization & {
  _view_: views.OrgabbrnameView;
  Organization: concepts.Organization & {
    _view_: views.OrgabbrnameView;
    Name: concepts.OrgAbbrName;
    Full_32_Name: concepts.OrgFullName;
    Roles_32_for_32_every_32_user: Array<
      concepts.Role & {
        _view_: views.RoleView;
      }
    >;
    Domains: Array<concepts.Domain>;
    External_32_identifiers: Array<concepts.Identifier>;
    Representatives: Array<
      concepts.Representative & {
        _view_: views.RepresentativeView;
        Name: concepts.Representative & {
          _view_: views.PersonfullnameView;
        };
        Email: concepts.Emailaddress;
        Role: concepts.FunctionTitle;
        Active: boolean;
        Active_32_group_32_membership: Array<
          concepts.Group & {
            _view_: views.GroupnameView;
          }
        >;
        Former_32_group_32_membership: Array<
          concepts.Group & {
            _view_: views.GroupnameView;
          }
        >;
      }
    >;
  };
  Service_32_accounts: Array<
    concepts.Account & {
      _view_: views.AccountView;
      Account: concepts.Account & {
        _view_: views.AccountView;
      };
      Account_32_id: concepts.UserID;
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