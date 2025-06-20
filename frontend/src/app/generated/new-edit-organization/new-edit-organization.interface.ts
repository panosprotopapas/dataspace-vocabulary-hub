/*
 * Generated code by Ampersand compiler
 * File:        new-edit-organization/new-edit-organization.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewEditOrganizationInterface = concepts.Organization & {
  _view_: views.OrgabbrnameView;
  Short_32_Name: concepts.OrgAbbrName;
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
      First_32_name: concepts.FirstName;
      Last_32_name: concepts.LastName;
      Function_32_title: concepts.FunctionTitle;
      Added: concepts.DateTime;
      Deactivated_32_on: concepts.DateTime;
      Deactivate: boolean;
      Accounts: concepts.Account & {
        _view_: views.AccountView;
      };
      Contact_32_details: concepts.Representative & {
        _view_: views.PersonnolabelView;
      };
    }
  >;
  Service_32_accounts: Array<
    concepts.Account & {
      _view_: views.AccountView;
      Account: concepts.Account & {
        _view_: views.AccountView;
      };
      Account_32_id: concepts.UserID;
    }
  >;
  View_32_details: concepts.Organization & {
    _view_: undefined;
  };
};