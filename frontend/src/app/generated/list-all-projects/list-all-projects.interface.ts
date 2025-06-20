/*
 * Generated code by Ampersand compiler
 * File:        list-all-projects/list-all-projects.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllProjectsInterface = Array<
  concepts.Project & {
    _view_: views.ProjectnameView;
    Project: concepts.Project & {
      _view_: views.ProjectnameView;
    };
    Order: concepts.SeqNr;
    Name: concepts.ProjectName;
    Is_32_public: boolean;
    Group: concepts.Group & {
      _view_: views.GroupnameView;
    };
    Account: concepts.Account & {
      _view_: views.AccountView;
    };
  }
>;