/*
 * Generated code by Ampersand compiler
 * File:        edit-issue/edit-issue.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type EditIssueInterface = concepts.Issue & {
  _view_: views.IssueView;
  Issue: concepts.Issue & {
    _view_: views.IssueView;
    Id: concepts.IssueIID__AI;
    Is_32_open: boolean;
    Title: concepts.Title;
    Submitter: concepts.Account & {
      _view_: views.AccountView;
    };
    Project: concepts.Issue & {
      _view_: views.IssueView;
      selectFrom: Array<
        concepts.Project & {
          _view_: views.ProjectnameView;
        }
      >;
      setRelation: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      emptyOption: '- Add project -';
      noOptionsTxt: 'No projects specified to select from';
    };
    Labels: concepts.Issue & {
      _view_: views.IssueView;
      selectFrom: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
        }
      >;
      setRelation: Array<
        concepts.LabelObject & {
          _view_: views.LabelobjectView;
        }
      >;
      emptyOption: '- Add label -';
      noOptionsTxt: 'No project labels specified to select from';
    };
    Supported_32_by: Array<
      concepts.Organization & {
        _view_: views.OrgabbrnameView;
      }
    >;
    Assigned_32_to: concepts.Account & {
      _view_: views.AccountView;
    };
    Request: concepts.Request;
    References: Array<
      concepts.Artefact & {
        _view_: views.ArtefactView;
      }
    >;
    Attachments: Array<
      concepts.FileObject & {
        _view_: views.FileobjectView;
      }
    >;
    _40_Proposed_41__32_solution: concepts.Solution;
    Datum_32_indiening: concepts.Date;
  };
  Discussion: Array<
    concepts.CRPost & {
      _view_: undefined;
      Date: concepts.Date;
      By: concepts.Account & {
        _view_: views.AccountView;
      };
      Post: concepts.Post;
    }
  >;
};