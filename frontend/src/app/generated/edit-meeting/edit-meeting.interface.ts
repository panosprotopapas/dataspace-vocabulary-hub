/*
 * Generated code by Ampersand compiler
 * File:        edit-meeting/edit-meeting.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditMeetingInterface = concepts.Meeting & {
  _view_: views.MeetingView;
  Details: concepts.Meeting & {
    _view_: views.MeetingView;
    Group: concepts.Group & {
      _view_: views.GroupnameView;
    };
    Date: concepts.Date;
    Location: concepts.Location;
  };
  Agenda: concepts.Meeting & {
    _view_: views.MeetingView;
    Meeting_32_agenda: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Issues: Array<
      concepts.Issue & {
        _view_: views.IssueView;
      }
    >;
  };
  Presence: concepts.Meeting & {
    _view_: views.MeetingView;
    Add_32_representative: Array<
      concepts.Representative & {
        _view_: views.RepresentativeView;
      }
    >;
    Add_32_all_32_group_32_members: boolean;
    Presence: Array<
      concepts.MeetingMember & {
        _view_: undefined;
        Member: concepts.MeetingMember & {
          _view_: views.MeetingmemberView;
        };
        Present: boolean;
        Linked_32_representative: concepts.Representative & {
          _view_: views.RepresentativeView;
        };
        In_32_group_63_: concepts.MeetingMember & {
          _view_: views.IngroupView;
        };
      }
    >;
  };
  Report: concepts.Meeting & {
    _view_: views.MeetingView;
    Meeting_32_minutes: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    Action_32_points: Array<
      concepts.ActionPoint & {
        _view_: undefined;
        AP: concepts.Description;
        Due_32_date: concepts.Date;
        For_32_all: boolean;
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
        Date_32_created: concepts.Date;
      }
    >;
  };
};