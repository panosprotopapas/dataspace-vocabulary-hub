/*
 * Generated code by Ampersand compiler
 * File:        edit-community/edit-community.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditCommunityInterface = concepts.Community & {
  _view_: views.CommunityView;
  Name: concepts.Name;
  Subscription_32_types: Array<
    concepts.SubscriptionType & {
      _view_: views.SubscriptiontypeView;
      Subscription_32_type: concepts.SubscriptionType & {
        _view_: views.SubscriptiontypeView;
      };
      Identifier: concepts.Identifier;
      Label: concepts.Label;
      Role: concepts.Role & {
        _view_: views.RoleView;
      };
      Groups: Array<
        concepts.Group & {
          _view_: views.GroupnameView;
        }
      >;
    }
  >;
};