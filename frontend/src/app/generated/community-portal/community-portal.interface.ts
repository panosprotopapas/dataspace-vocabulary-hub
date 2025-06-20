/*
 * Generated code by Ampersand compiler
 * File:        community-portal/community-portal.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type CommunityPortalInterface = concepts.Account & {
  _view_: views.AccountView;
  My_32_groups: Array<
    concepts.Group & {
      _view_: views.GroupnameView;
      Group: concepts.Group & {
        _view_: views.GroupnameView;
      };
      Active: boolean;
      Projects: Array<
        concepts.Project & {
          _view_: views.ProjectnameView;
        }
      >;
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
    }
  >;
  My_32_organizations: Array<
    concepts.Organization & {
      _view_: views.OrgabbrnameView;
      Organization: concepts.OrgFullName;
      Members: Array<
        concepts.Representative & {
          _view_: views.RepresentativeView;
          Name: concepts.Representative & {
            _view_: views.PersonfullnameView;
          };
          Role: concepts.FunctionTitle;
          Active: boolean;
        }
      >;
      Groups: Array<
        concepts.GroupMembership & {
          _view_: undefined;
          Group: concepts.GroupName;
          Representative: concepts.Representative & {
            _view_: views.PersonfullnameView;
          };
          Role: concepts.FunctionTitle;
          Active: boolean;
        }
      >;
    }
  >;
};