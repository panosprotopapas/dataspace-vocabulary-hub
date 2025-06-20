/*
 * Generated code by Ampersand compiler
 * File:        domainorgs/domainorgs.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type DomainorgsInterface = Array<
  concepts.Organization & {
    _view_: views.OrgabbrnameView;
    ignore: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
  }
>;