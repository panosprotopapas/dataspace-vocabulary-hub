/*
 * Generated code by Ampersand compiler
 * File:        issue/issue.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type IssueInterface = concepts.Issue & {
  _view_: views.IssueView;
  Submitter: concepts.Account & {
    _view_: views.AccountView;
  };
  Date_32_submitted: concepts.Date;
  Open: boolean;
  Labels: Array<
    concepts.LabelObject & {
      _view_: views.LabelobjectView;
      Label: concepts.Label;
      Description: concepts.Description;
      Color: concepts.Color;
    }
  >;
  SupportedBy: Array<
    concepts.Organization & {
      _view_: views.OrgabbrnameView;
    }
  >;
  Assigned_32_to: concepts.Account & {
    _view_: views.AccountView;
  };
  Project: concepts.Project & {
    _view_: views.ProjectnameView;
  };
  Request: concepts.Request;
  References: Array<
    concepts.Artefact & {
      _view_: views.ArtefactView;
      aboutCodelist: concepts.Codelist & {
        _view_: views.CodelistnameView;
      };
      aboutElement: concepts.Element & {
        _view_: views.ElementdefaultView;
      };
      aboutSpecification: concepts.Specification & {
        _view_: views.SpecificationdefaultView;
      };
      aboutSpecVersion: concepts.SpecVersion & {
        _view_: views.SpecversiondefaultView;
      };
      aboutSkosConcept: concepts.SkosConcept & {
        _view_: views.SkosconceptlinkView;
      };
    }
  >;
  Attachments: Array<
    concepts.FileObject & {
      _view_: views.FileobjectView;
    }
  >;
  Solution: concepts.Solution;
  Discussion: Array<
    concepts.CRPost & {
      _view_: undefined;
      Date: concepts.Date;
      By: concepts.Account & {
        _view_: views.AccountView;
      };
      Comment: concepts.Post;
    }
  >;
  Reply: concepts.Post;
};