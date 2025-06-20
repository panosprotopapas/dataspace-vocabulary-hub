/*
 * Generated code by Ampersand compiler
 * File:        accounts/accounts.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type AccountsInterface = Array<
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