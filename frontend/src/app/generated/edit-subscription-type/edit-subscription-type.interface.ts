/*
 * Generated code by Ampersand compiler
 * File:        edit-subscription-type/edit-subscription-type.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditSubscriptionTypeInterface = concepts.SubscriptionType & {
  _view_: views.SubscriptiontypeView;
  Community: concepts.Community & {
    _view_: views.CommunityView;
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
  Subscriptions: Array<
    concepts.Subscription & {
      _view_: undefined;
      Account: concepts.Account & {
        _view_: views.AccountView;
      };
      Start_32_datetime: concepts.DateTime;
      End_32_datetime: concepts.DateTime;
    }
  >;
};