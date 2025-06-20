/*
 * Generated code by Ampersand compiler
 * File:        new-edit-codelist/new-edit-codelist.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type NewEditCodelistInterface = concepts.Codelist & {
  _view_: views.CodelistnameView;
  Codelist: concepts.Codelist & {
    _view_: views.CodelistnameView;
    Name: concepts.CLName;
    Link: concepts.URL;
    Note: concepts.Note;
    Maintained_32_by: concepts.Organization & {
      _view_: views.OrgabbrnameView;
    };
    Last_32_updated: concepts.Date;
    Is_32_external: boolean;
    Is_32_subset: boolean;
    Is_32_union_32_of: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
      }
    >;
  };
  Used_32_by: concepts.Codelist & {
    _view_: views.CodelistnameView;
    Message_32_models: Array<
      concepts.Element & {
        _view_: views.ElementdefaultView;
        Used_32_by_32_element: concepts.Element & {
          _view_: views.ElementpathView;
        };
        Part_32_of_32_message: concepts.Message & {
          _view_: views.MessageView;
        };
      }
    >;
    As_32_sublist_32_of_32_union_32_codelists: Array<
      concepts.Codelist & {
        _view_: views.CodelistnameView;
        Codelist: concepts.Codelist & {
          _view_: views.CodelistnameView;
        };
      }
    >;
  };
  List: Array<
    concepts.CodelistEntry & {
      _view_: views.ClecodeView;
      Code: concepts.Code;
      Description: concepts.Description;
      Added: concepts.Date;
      Removed: concepts.Date;
      Status: concepts.CLEStatus & {
        _view_: undefined;
      };
      Reported_32_by: concepts.Organization & {
        _view_: views.OrgabbrnameView;
      };
      Edit_32_entry: concepts.CodelistEntry & {
        _view_: views.EditcleView;
      };
    }
  >;
  Development: concepts.Artefact & {
    _view_: views.ArtefactView;
    Labels: concepts.Artefact & {
      _view_: views.ArtefactView;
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
    Notes_32__40_not_32_public_41_: concepts.Note;
    Issue: Array<
      concepts.Issue & {
        _view_: views.IssueView;
        _35_: concepts.IssueIID__AI;
        Issue: concepts.Issue & {
          _view_: views.IssueView;
        };
        Submitter: concepts.Account & {
          _view_: views.AccountView;
        };
        Is_32_open: boolean;
        Submitted: concepts.Date;
      }
    >;
  };
  Migrate: concepts.Codelist & {
    _view_: views.CodelistnameView;
    Migrate_32_to_32_taxonomy: boolean;
    Taxonomy: concepts.Taxonomy & {
      _view_: views.SpecificationdefaultView;
    };
  };
};