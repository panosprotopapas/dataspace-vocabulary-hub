/*
 * Generated code by Ampersand compiler
 * File:        groups/groups.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type GroupsInterface = concepts.SESSION & {
  _view_: views.SessionView;
  My_32_groups: Array<
    concepts.Group & {
      _view_: views.GroupnameView;
      Group: concepts.Group & {
        _view_: views.GroupnameView;
      };
      Active: boolean;
      Meetings: Array<
        concepts.Meeting & {
          _view_: views.MeetingView;
          Meeting: concepts.Meeting & {
            _view_: views.MeetingView;
          };
          Date: concepts.Date;
          Location: concepts.Location;
        }
      >;
      Group_32_members: Array<
        concepts.GroupMembership & {
          _view_: undefined;
          Name: concepts.Representative & {
            _view_: views.PersonfullnameView;
          };
        }
      >;
    }
  >;
  All_32_groups: Array<
    concepts.Group & {
      _view_: views.GroupnameView;
      Group: concepts.GroupName;
      Active: boolean;
    }
  >;
};