/*
 * Generated code by Ampersand compiler
 * File:        edit-group/edit-group.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditGroupInterface = concepts.Group & {
  _view_: views.GroupnameView;
  Group: concepts.Group & {
    _view_: views.GroupnameView;
    Group_32_name: concepts.GroupName;
    Active: boolean;
    Projects: Array<
      concepts.Project & {
        _view_: views.ProjectnameView;
        Project: concepts.Project & {
          _view_: views.ProjectnameView;
        };
        Name: concepts.ProjectName;
        Is_32_public: boolean;
      }
    >;
    Action_32_points: Array<
      concepts.ActionPoint & {
        _view_: undefined;
        Action_32_point: concepts.Description;
        Due_32_date: concepts.Date;
        Owner: concepts.ActionPoint & {
          _view_: undefined;
          selectFrom: Array<
            concepts.Representative & {
              _view_: views.RepresentativeView;
            }
          >;
          setRelation: Array<
            concepts.Representative & {
              _view_: views.RepresentativeView;
            }
          >;
          emptyOption: '- Add group member -';
          noOptionsTxt: 'No group members to select from';
        };
        Done_63_: boolean;
      }
    >;
  };
  Members: concepts.Group & {
    _view_: views.GroupnameView;
    Add_32_representative: Array<
      concepts.Representative & {
        _view_: views.RepresentativeView;
      }
    >;
    Group_32_memberships: Array<
      concepts.GroupMembership & {
        _view_: undefined;
        Member: concepts.GroupMembership & {
          _view_: views.GroupmemberView;
        };
        Function: concepts.FunctionTitle;
        Roles: Array<
          concepts.Role & {
            _view_: views.RoleView;
          }
        >;
        Active: boolean;
        Started: concepts.DateTime;
        Deactivated_32_on: concepts.DateTime;
        Deactivate: boolean;
        Linked_32_representative: concepts.Representative & {
          _view_: views.RepresentativeView;
        };
      }
    >;
  };
  Meetings: Array<
    concepts.Meeting & {
      _view_: views.MeetingView;
      Meeting: concepts.Meeting & {
        _view_: views.MeetingView;
      };
      Number: concepts.SeqNr;
      Date: concepts.Date;
      Location: concepts.Location;
    }
  >;
  Subscription_32_access: Array<
    concepts.SubscriptionType & {
      _view_: views.SubscriptiontypeView;
      Subscription_32_type: concepts.SubscriptionType & {
        _view_: views.SubscriptiontypeView;
      };
      Id: concepts.Identifier;
      Label: concepts.Label;
      Role: concepts.Role & {
        _view_: views.RoleView;
      };
    }
  >;
};