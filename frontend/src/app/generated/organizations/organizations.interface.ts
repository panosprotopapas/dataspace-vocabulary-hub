/*
 * Generated code by Ampersand compiler
 * File:        organizations/organizations.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type OrganizationsInterface = Array<
  concepts.Organization & {
    _view_: views.OrgabbrnameView;
    Organization: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
    Short_32_name: concepts.OrgAbbrName;
    Full_32_name: concepts.OrgFullName;
  }
>;