/*
 * Generated code by Ampersand compiler
 * File:        group/group.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type GroupInterface = concepts.Group & {
  _view_: views.GroupnameView;
  Info: concepts.Group & {
    _view_: views.GroupnameView;
    Group: concepts.Group & {
      _view_: views.GroupnameView;
    };
    Projects: Array<
      concepts.Project & {
        _view_: views.ProjectnameView;
      }
    >;
    Open_32_action_32_points: Array<
      concepts.ActionPoint & {
        _view_: undefined;
        Action_32_point: concepts.Description;
        Due_32_date: concepts.Date;
        For_32_all: boolean;
        Owner: Array<
          concepts.Representative & {
            _view_: views.RepresentativeView;
          }
        >;
        Done: boolean;
      }
    >;
  };
  Tabs: concepts.Group & {
    _view_: views.GroupnameView;
    Meetings: Array<
      concepts.Meeting & {
        _view_: views.MeetingView;
        Meeting: concepts.Meeting & {
          _view_: views.MeetingView;
        };
        Date: concepts.Date;
        Location: concepts.Location;
        Documents: Array<
          concepts.FileObject & {
            _view_: views.FileobjectView;
          }
        >;
        Issues: Array<
          concepts.Issue & {
            _view_: views.IssueView;
            iid: concepts.IssueIID__AI;
            title: concepts.Title;
            isOpen: boolean;
          }
        >;
      }
    >;
    Group_32_members: Array<
      concepts.GroupMembership & {
        _view_: undefined;
        Organization: concepts.Organization & {
          _view_: views.OrgabbrnameView;
        };
        Name: concepts.Representative & {
          _view_: views.PersonfullnameView;
        };
        Email: concepts.Emailaddress;
        Role: concepts.FunctionTitle;
      }
    >;
  };
};