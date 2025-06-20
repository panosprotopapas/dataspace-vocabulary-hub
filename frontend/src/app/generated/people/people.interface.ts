/*
 * Generated code by Ampersand compiler
 * File:        people/people.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type PeopleInterface = Array<
  concepts.Representative & {
    _view_: views.RepresentativeView;
    Representative: concepts.Representative & {
      _view_: views.PersonfullnameView;
    };
    Organization: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
    Role: concepts.FunctionTitle;
    Account: concepts.Account & {
      _view_: views.AccountView;
    };
  }
>;