/*
 * Generated code by Ampersand compiler
 * File:        list-all-communities/list-all-communities.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type ListAllCommunitiesInterface = Array<
  concepts.Community & {
    _view_: views.CommunityView;
    Community: concepts.Community & {
      _view_: views.CommunityView;
    };
    Name: concepts.Name;
  }
>;