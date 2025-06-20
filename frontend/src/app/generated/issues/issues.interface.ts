/*
 * Generated code by Ampersand compiler
 * File:        issues/issues.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type IssuesInterface = concepts.SESSION & {
  _view_: views.SessionView;
  all: Array<
    concepts.Issue & {
      _view_: views.IssuenoviewView;
      ID: concepts.Issue & {
        _view_: views.IssueView;
      };
      IID: concepts.IssueIID__AI;
      Title: concepts.Title;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      ProjectLabel: concepts.ProjectName;
      Submitter: concepts.Account & {
        _view_: views.AccountView;
      };
      SubmitterLabel: concepts.UserID;
      AssignedTo: concepts.Account & {
        _view_: views.AccountView;
      };
      AssignedToLabel: concepts.UserID;
      Is_32_open: boolean;
      Labels: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
          Label: concepts.Label;
          Description: concepts.Description;
          Color: concepts.Color;
        }
      >;
      Submitted: concepts.Date;
      Last_32_comment: concepts.Date;
      NumberOfComments: concepts.IssueIID__AI;
    }
  >;
  myOrg: Array<
    concepts.Issue & {
      _view_: views.IssuenoviewView;
      ID: concepts.Issue & {
        _view_: views.IssueView;
      };
      IID: concepts.IssueIID__AI;
      Title: concepts.Title;
      Project: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      ProjectLabel: concepts.ProjectName;
      Submitter: concepts.Account & {
        _view_: views.AccountView;
      };
      SubmitterLabel: concepts.UserID;
      AssignedTo: concepts.Account & {
        _view_: views.AccountView;
      };
      AssignedToLabel: concepts.UserID;
      Is_32_open: boolean;
      Labels: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
          Label: concepts.Label;
          Description: concepts.Description;
          Color: concepts.Color;
        }
      >;
      Submitted: concepts.Date;
      Last_32_comment: concepts.Date;
      NumberOfComments: concepts.IssueIID__AI;
    }
  >;
  Create_32_new: Array<
    concepts.Issue & {
      _view_: views.IssuenoviewView;
      title: concepts.Title;
      request: concepts.Request;
    }
  >;
};